"""Aggregates for the SpaceX charts. Input: public dataset_part_2.csv (90 launches) from the SpaceX capstone repo."""
import json, sys, math
import pandas as pd
df = pd.read_csv(sys.argv[1])
df['year'] = pd.to_datetime(df['Date']).dt.year
def wilson(k, n, z=1.96):
    p = k / n; d = 1 + z*z/n
    c = (p + z*z/(2*n)) / d; h = z*math.sqrt(p*(1-p)/n + z*z/(4*n*n)) / d
    return [round(100*(c-h), 1), round(100*(c+h), 1)]
by_year = []
for y, g in df.groupby('year'):
    k, n = int(g['Class'].sum()), len(g)
    by_year.append({'year': int(y), 'k': k, 'n': n, 'lo': wilson(k, n)[0], 'hi': wilson(k, n)[1]})
out = {'n': len(df), 'k': int(df['Class'].sum()), 'ci': wilson(int(df['Class'].sum()), len(df)),
       'points': [[int(r.FlightNumber), round(float(r.PayloadMass)), int(r.Class)] for r in df.itertuples()],
       'by_year': by_year}
json.dump(out, open('src/data/spacex.json', 'w'), separators=(',', ':'))
print(out['n'], out['k'], out['ci']); print(by_year)
