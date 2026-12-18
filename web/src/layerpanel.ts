import type { HUD } from './hud';
import { has, onLang, t } from './i18n';
import { guess, loadBaked, readFile, toLayer, wfsBase, wfsTable, wfsTypes,
         type PointLayer, type Table } from './layers';
import { CATEGORY_STYLE, type PoiLayer } from './pois';
import type { World } from './world';

/**
 * The layers panel: a checkbox per data layer and per kind of OpenStreetMap
 * label, buttons for adding a file or a WFS feature type, and the window as a
 * drop target. Every import goes through a dialog that picks the columns that
 * place, label and describe the points. The mouse is captured while playing,
 * so using the panel means Esc first; dropping a file works at any time.
 */
export class LayerPanel {
  private readonly el = document.getElementById('layers')!;
  private readonly list = document.getElementById('layerlist')!;
  private readonly picker = document.getElementById('layerfile') as HTMLInputElement;
  private readonly dlg = document.getElementById('importdlg')!;
  /** Closes the open dialog as if cancelled. */
  private cancel: (() => void) | null = null;

  constructor(private readonly pois: PoiLayer, private readonly world: World,
              private readonly hud: HUD) {
    document.getElementById('layeradd')!.addEventListener('click', () => this.picker.click());
    document.getElementById('layerwfs')!.addEventListener('click', () => this.wfs());
    this.picker.addEventListener('change', () => {
      void this.addFiles([...this.picker.files ?? []]);
      this.picker.value = '';
    });
    // the whole window is a drop target
    addEventListener('dragover', (e) => { e.preventDefault(); document.body.classList.add('dragging'); });
    addEventListener('dragleave', (e) => {
      if (!e.relatedTarget) document.body.classList.remove('dragging');
    });
    addEventListener('drop', (e) => {
      e.preventDefault();
      document.body.classList.remove('dragging');
      void this.addFiles([...e.dataTransfer?.files ?? []]);
    });
    // the dialog keeps the keyboard from the game
    this.dlg.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Escape') this.cancel?.();
    });
  }

  async load(): Promise<this> {
    onLang(() => this.render());
    for (const l of await loadBaked()) this.pois.addLayer(l);
    this.render();
    return this;
  }

  toggle(): boolean {
    return !this.el.classList.toggle('closed');
  }

  private async addFiles(files: File[]): Promise<void> {
    for (const f of files) {
      try {
        await this.importTable(await readFile(f));
      } catch (err) {
        this.hud.hint(`${f.name}: ${(err as Error).message}`, 6);
      }
    }
  }

  /** Let the columns be chosen, then add the layer. */
  private async importTable(tab: Table): Promise<void> {
    const got = await this.choose(tab);
    if (!got) return;
    const { layer, outside } = got;
    this.pois.addLayer(layer);
    const inside = layer.points.filter((p) => this.world.covers(p.x, p.z)).length;
    const notes = [
      inside < layer.points.length ? t('layers.inArea', { n: inside }) : '',
      outside ? t('layers.outside', { n: outside }) : '',
    ].filter(Boolean);
    this.hud.hint(t('layers.added', { name: layer.name, n: layer.points.length })
      + (notes.length ? ` (${notes.join(', ')})` : ''), 4);
    this.el.classList.remove('closed');
    this.render();
  }

  /* --- dialogs ----------------------------------------------------------------- */

  private open(content: Node[]): void {
    this.cancel?.();
    document.exitPointerLock?.();
    this.dlg.replaceChildren(...content);
    this.dlg.hidden = false;
    this.cancel = () => this.close();
  }

  private close(): void {
    this.dlg.hidden = true;
    this.dlg.replaceChildren();
    this.cancel = null;
  }

  /** The import dialog: name, coordinates, label and attribute columns. */
  private choose(tab: Table): Promise<ReturnType<typeof toLayer> | null> {
    const c = guess(tab);
    const options = (sel: string) => [
      h('option', { value: '', textContent: '—' }),
      ...tab.cols.map((col) => h('option', { value: col, textContent: col, selected: col === sel })),
    ];
    const name = h('input', { type: 'text', value: c.name });
    const x = h('select', {}, ...options(c.x));
    const y = h('select', {}, ...options(c.y));
    const label = h('select', {}, ...options(c.label));
    const boxes = tab.cols.map((col) => {
      const box = h('input', { type: 'checkbox', checked: c.attrs.includes(col) });
      const sample = tab.rows.find((r) => r[col])?.[col] ?? '';
      return { col, box, row: h('label', { className: 'layer' }, box,
        h('span', { className: 'lname', textContent: col }),
        h('span', { className: 'count', textContent: sample.slice(0, 24) })) };
    });
    const err = h('div', { className: 'imperr' });
    const ok = h('button', { className: 'primary', textContent: t('imp.ok') });
    const cancel = h('button', { textContent: t('imp.cancel') });
    this.open([
      h('h3', { textContent: t('imp.title') }),
      h('div', { className: 'dim', textContent: [t('imp.rows', { n: tab.rows.length }), tab.note]
        .filter(Boolean).join(' · ') }),
      field(t('imp.name'), name),
      field(t('imp.where'), tab.geom
        ? h('div', { textContent: t('imp.geom') })
        : h('div', { className: 'impxy' }, h('label', {}, t('imp.x'), x), h('label', {}, t('imp.y'), y))),
      field(t('imp.label'), label),
      field(t('imp.attrs'), h('div', { className: 'impattrs' }, ...boxes.map((b) => b.row))),
      err,
      h('div', { className: 'impbtns' }, cancel, ok),
    ]);
    return new Promise((resolve) => {
      this.cancel = () => { this.close(); resolve(null); };
      cancel.onclick = this.cancel;
      ok.onclick = () => {
        try {
          const got = toLayer(tab, {
            name: name.value.trim() || tab.name, x: x.value, y: y.value, label: label.value,
            attrs: boxes.filter((b) => b.box.checked).map((b) => b.col),
          }, this.world.origin);
          this.close();
          resolve(got);
        } catch (e) {
          err.textContent = (e as Error).message;
        }
      };
    });
  }

  /** Ask a WFS for its feature types, load one, then on to the import dialog. */
  private wfs(): void {
    const url = h('input', { type: 'url', placeholder: 'https://gdi.berlin.de/services/wfs/…' });
    const ask = h('button', { textContent: t('wfs.query') });
    const types = h('select', { hidden: true });
    const msg = h('div', { className: 'imperr' });
    const load = h('button', { className: 'primary', textContent: t('wfs.load'), disabled: true });
    const cancel = h('button', { textContent: t('imp.cancel') });
    let base = '';
    const titles = new Map<string, string>();
    const query = async () => {
      msg.textContent = t('wfs.loading');
      try {
        const w = wfsBase(url.value);
        base = w.base;
        const list = await wfsTypes(base);
        titles.clear();
        types.replaceChildren(...list.map((ft) => {
          titles.set(ft.name, ft.title);
          return h('option', { value: ft.name, selected: ft.name === w.type,
                               textContent: ft.title ? `${ft.title} (${ft.name})` : ft.name });
        }));
        types.hidden = false;
        load.disabled = false;
        msg.textContent = '';
      } catch (e) {
        msg.textContent = (e as Error).message;
      }
    };
    ask.onclick = () => void query();
    url.onkeydown = (e) => { if (e.key === 'Enter') void query(); };
    load.onclick = async () => {
      msg.textContent = t('wfs.loading');
      load.disabled = true;
      try {
        await this.importTable(await wfsTable(base, types.value, titles.get(types.value) ?? ''));
      } catch (e) {
        msg.textContent = (e as Error).message;
        load.disabled = false;
      }
    };
    cancel.onclick = () => this.close();
    this.open([
      h('h3', { textContent: t('wfs.title') }),
      h('div', { className: 'dim', textContent: t('wfs.help') }),
      h('div', { className: 'impxy' }, url, ask),
      types,
      msg,
      h('div', { className: 'impbtns' }, cancel, load),
    ]);
    url.focus();
  }

  /* --- the list ------------------------------------------------------------------ */

  render(): void {
    const data = [...this.pois.layers.values()].map((l) => this.row(l));
    const osm = [
      check(t('osm.streets'), '#f2efe8', this.pois.showStreets, (on) => { this.pois.showStreets = on; }),
      ...Object.entries(CATEGORY_STYLE).map(([k, v]) =>
        check(t(`osm.${k}`), v.colour, this.pois.enabled.has(k), () => this.pois.toggleCategory(k))),
    ];
    for (const r of osm) r.querySelector('.swatch')!.classList.add('round');
    this.list.replaceChildren(
      h('div', { className: 'lhead', textContent: t('layers.data') }),
      ...(data.length ? data : [h('div', { className: 'dim', textContent: t('layers.none') })]),
      h('div', { className: 'lhead', textContent: 'OpenStreetMap', title: '© OpenStreetMap contributors' }),
      ...osm,
    );
  }

  private row(l: PointLayer): HTMLElement {
    const row = check(label(l), l.colour, l.on, (on) => { l.on = on; });
    if (l.attribution) row.title = l.attribution;
    row.append(h('span', { className: 'count', textContent: String(l.points.length) }));
    // baked layers too: removed until the next reload
    const del = h('button', { textContent: '×', title: t('layers.remove') });
    del.addEventListener('click', (e) => {
      e.preventDefault();
      this.pois.removeLayer(l.id);
      this.render();
    });
    row.append(del);
    return row;
  }
}

/** Baked layers have a name in each language; uploads keep their own. */
function label(l: PointLayer): string {
  return !l.uploaded && has(`layer.${l.id}`) ? t(`layer.${l.id}`) : l.name;
}

/** document.createElement with properties and children. */
function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {},
                                                  ...kids: (Node | string)[]): HTMLElementTagNameMap[K] {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
}

function check(name: string, colour: string, on: boolean, set: (on: boolean) => void): HTMLLabelElement {
  const box = h('input', { type: 'checkbox', checked: on });
  box.addEventListener('change', () => set(box.checked));
  const swatch = h('span', { className: 'swatch' });
  swatch.style.background = colour;
  return h('label', { className: 'layer' }, box, swatch, h('span', { className: 'lname', textContent: name }));
}

function field(name: string, control: HTMLElement): HTMLElement {
  return h('div', { className: 'impfield' }, h('span', { className: 'dim', textContent: name }), control);
}
