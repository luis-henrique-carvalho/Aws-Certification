## Revisões Atrasadas e de Hoje

```dataview
TASK
FROM #aws/modulos
WHERE
    contains(file.folder, "AWS") AND (
        (date(today) >= date(revisao_1) AND !c1) OR
        (date(today) >= date(revisao_2) AND !c2) OR
        (date(today) >= date(revisao_3) AND !c3) OR
        (date(today) >= date(revisao_4) AND !c4)
    )
GROUP BY file.link
```
## Próximas Revisões (7 dias)

```dataview
TABLE
    revisao_1 AS "Revisão 1",
    revisao_2 AS "Revisão 2",
    revisao_3 AS "Revisão 3",
    revisao_4 AS "Revisão 4"
FROM #aws/modulos
WHERE 
	contains(file.folder, "AWS")  AND 
	data_estudo > date(today) - dur(30 days)
SORT data_estudo ASC
```