# Retrieval evaluation

- generated: 2026-11-29 21:42 UTC
- cases: `D:\Major\bis_scraper\eval\retrieval_cases.jsonl`
- retriever: `bm25+tfidf+dense -> cross-encoder:cross-encoder/ms-marco-MiniLM-L-6-v2`
- retrieval samples: 68
- end-to-end RAG samples: 56

## Report

```
Retrieval evaluation
  corpus provenance     REAL CORPUS
  cases                 68   (scored 56, out-of-scope 12)
  corpus                1953 standards, 24353 chunks
  reranker              bm25+tfidf+dense -> cross-encoder:cross-encoder/ms-marco-MiniLM-L-6-v2
  top_k                 10   (repeats 1)

Coverage
  scored cases          56
  covered (answerable)  33/56  (58.9%)
  out-of-scope cases    12   (reported separately below)
  standards not held    23 distinct  (affecting 23 case(s))
                        a retriever cannot return a standard the corpus lacks,
                        so every rate below is given twice: covered-only,
                        and end-to-end (which counts these as misses)

Ranking
                       covered     end-to-end
  Hit Rate @1           63.6%       37.5%
  Hit Rate @3           69.7%       41.1%
  Hit Rate @5           81.8%       48.2%
  Hit Rate @10          81.8%       48.2%
  MRR @5               0.6869      0.4048
  MRR @10              0.6869      0.4048
  exact edition         78.8%      (current edition, not just the right number)

Correctness of what was emitted
  Invalid citation rate  0.0%   (0 of 176 citations, mode: extractive)
                        (invalid citation rate in extractive mode)
                        NOTE: extractive mode quotes retrieved text, so this
                        is 0 by construction here. It only measures the model
                        when an LLM is configured (BIS_RAG_LLM).
  Superseded-first       3.0%   (1 of 33 cases; target 0%)
                        a withdrawn edition ranking ABOVE its own current
                        edition, or appearing with the current one absent
                        from the window. Measured with the current-only
                        filter disabled, so this scores the ranking rather
                        than the filter the API applies before a user sees it
  Superseded exposure    0.0%   (0 of 33 cases in recommend mode; target 0%)
                        a withdrawn edition reaching the ranked
                        recommendations. Separate from the ordering metric
                        above: that one asks how it was ranked, this one
                        asks whether it was offered at all.
                        informational: withdrawn editions were retrieved
                        in 1 case(s) but ranked below their
                        current edition -- IS 10070:1982

Out-of-scope queries  (expected = [])
  cases                 12
  declined (correct)    0/12   (0.0%)
  best raw score        0.0388   (strongest an unrelated query scored)
  weakest real hit      0.0177   (weakest top score among covered cases)
                        the two sets overlap, so no score floor can
                        separate them: relevance on this corpus is a
                        ranking signal, not a confidence one
    not declined: neg-company-registration -> IS 10047:2023, IS 269:2013
    not declined: neg-restaurant       -> IS 1005:1992, IS 10052 (Part 1):1999
    not declined: neg-capital-city     -> IS 800:2007, IS 13947 (Part 5 / Section 2):2004
    not declined: neg-income-tax       -> IS 1009:2023, IS 1009:1979
    not declined: neg-cricket          -> IS/IEC 62271-200:2011, IS 15298 (Part 1):2011

Latency (per query, ms)
                        samples  P50     P95     P99
  retrieval             68       2279.8  4706.0  4939.4
  end-to-end RAG        56       2694.7  4625.2  5211.4
                        a P99 from 68 samples is ~the second-worst observation;
                        use --repeats for a tail figure worth quoting

Retrieval stages (ms)
                        where the time inside `retrieval` above goes
  stage               P50      P95      P99
  query_processing    0.678    1.263    1.757
  sparse              134.300  299.205  361.990
  dense               236.742  435.404  893.049
  fusion              0.635    1.501    2.137
  rerank              1905.149 4180.199 4552.520
  total               2279.440 4705.668 4939.113
                        measured where each stage runs, not derived
                        from the total

End-to-end RAG latency (ms) -- retrieval plus generation
  samples 56   P50 2694.67   P95 4625.18   P99 5211.41

By difficulty  (does it work when the question has no keywords in it?)
  easy     n=11   Hit@1 81.8%    Hit@5 90.9%    MRR@5 0.841
  medium   n=18   Hit@1 55.6%    Hit@5 77.8%    MRR@5 0.620
  hard     n=4    Hit@1 50.0%    Hit@5 75.0%    MRR@5 0.562

By sector
  Electrical & Electronics n=14   covered 5    Hit@5 28.6%    MRR@5 0.179
  Cement & Concrete      n=13   covered 10   Hit@5 69.2%    MRR@5 0.526
  Structural Steel       n=13   covered 8    Hit@5 53.8%    MRR@5 0.487
  Water & Sanitation     n=10   covered 8    Hit@5 50.0%    MRR@5 0.500
  Masonry                n=3    covered 2    Hit@5 66.7%    MRR@5 0.667  (n<10: one case moves this)
  Plumbing & Sanitation  n=3    covered 0    Hit@5 0.0%     MRR@5 0.000  (n<10: one case moves this)

Standards the corpus does not hold (23)  -- what to scrape next
  IS 10322       costs 1 case(s): proc-luminaire
  IS 12269       costs 1 case(s): proc-cement-53
  IS 1239        costs 1 case(s): proc-steel-tubes-water
  IS 12640       costs 1 case(s): proc-rccb
  IS 13983       costs 1 case(s): proc-kitchen-sink
  ... and 18 more; see missing_corpus_standards.json

Missed within the top 5 (6)
  proc-pvc-soil-waste      expected IS 13488
                           query: PVC pipe for soil and waste discharge from a building
                           got:   IS 13592:2013, IS 13592:2013, IS 13592:2013
  proc-pvc-cable           expected IS 694
                           query: PVC insulated cable for domestic wiring up to 1100 volts
                           got:   IS 732:2019, IS 732:2019, IS 732:2019
  proc-drinking-water      expected IS 10500
                           query: what is safe to drink, permissible limits for drinking water quality
                           got:   IS 14543:2016, IS 10151:1982, IS 14543:2016
  proc-borewell-salty      expected IS 10500
                           query: my borewell water tastes salty and nobody knows what is safe to drink
                           got:   IS 14543:2016, IS 14543:2016, IS 14543:2016
  proc-admixture           expected IS 9103
                           query: concrete admixture to improve workability
                           got:   IS 456:2000, IS 456:2000, IS 456:2000
  proc-steel-design        expected IS 800
                           query: design of a steel framed industrial shed, which code of practice
                           got:   IS 7317:1993, IS 3103:1989, IS 807:2006

note: first search excluded from latency as a warm-up
note: cases file: D:\Major\bis_scraper\eval\retrieval_cases.jsonl
```

## Ablation

| config | Hit@1 | Hit@5 | MRR@5 | exact edition | hard Hit@5 | P50 ms | P95 ms |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tfidf_only` | 0.0000 | 0.0000 | 0.0000 | 0.0000 | 0.0000 | 1.21 | 3.31 |
| `bm25_only` | 0.5758 | 0.7273 | 0.6389 | 0.7879 | 0.7500 | 120.21 | 281.87 |
| `dense_only` | 0.5455 | 0.6667 | 0.5833 | 0.6667 | 0.2500 | 228.76 | 319.8 |
| `bm25_dense` | 0.5758 | 0.7576 | 0.6323 | 0.7273 | 0.5000 | 363.64 | 621.31 |
| `bm25_dense_rrf` | 0.6061 | 0.7273 | 0.6333 | 0.7273 | 0.2500 | 347.26 | 506.93 |
| `bm25_dense_rrf_rerank` | 0.6364 | 0.8182 | 0.6869 | 0.7879 | 0.7500 | 2225.79 | 4319.61 |

End-to-end hit rates (`hit@*_end_to_end` in `ablation.csv`) count cases whose standard the corpus does not hold as misses; the columns above are covered-only.

## Targets versus measurements

| metric | target | measured | status |
| --- | --- | --- | --- |
| superseded-first violation rate | 0 | 0.0303 | MISSED |
| superseded exposure in recommend mode | 0 | 0.0000 | met |
| out-of-scope rejection accuracy | 1 | 0.0000 | MISSED |
| invalid citation rate (extractive) | 0 | 0.0000 | met |

A target is a commitment; a measurement is an observation about one corpus. The two supersession targets are hard zero and are gated in CI. The hit rates are not targets -- there is no agreed number for a corpus this size, and picking one would invent an expectation.
