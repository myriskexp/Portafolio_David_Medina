"""Aggregates for the Medicamentos charts. Input: the 6,000-run simulated-data workbook (local, not in repo).
Output: src/data/medicamentos.json (histogram counts + a fixed-seed sample of simulated points). Simulated, not people."""
import json, sys
import numpy as np, pandas as pd
src = sys.argv[1]
df = pd.read_excel(src, sheet_name='Datos_Simulados').apply(pd.to_numeric, errors='coerce')
d1, d2 = df['Modelo_Duracion!$E$10'], df['Modelo_Duracion!$F$10']
c1, c2 = df['Modelo_Costo!$B$20'], df['Modelo_Costo!$C$20']
n = len(df.dropna(subset=[d1.name, d2.name, c1.name, c2.name]))
def hist(s, lo, hi, step):
    edges = np.arange(lo, hi + step, step)
    counts, _ = np.histogram(s.dropna(), bins=edges)
    return {'lo': lo, 'step': step, 'pct': [round(100 * c / n, 2) for c in counts]}
rng = np.random.default_rng(2026)
idx = rng.choice(n, 700, replace=False)
out = {
    'runs': n,
    'days': {'e1': hist(d1, 70, 145, 2.5), 'e2': hist(d2, 70, 145, 2.5)},
    'cost': {'e1': hist(c1, 15000, 34000, 500), 'e2': hist(c2, 15000, 34000, 500)},
    'scatter_e2': [[round(float(d2.iloc[i]), 1), int(round(c2.iloc[i]))] for i in idx],
}
json.dump(out, open('src/data/medicamentos.json', 'w'), separators=(',', ':'))
print(n, len(out['scatter_e2']), sum(out['days']['e1']['pct']), sum(out['cost']['e2']['pct']))
