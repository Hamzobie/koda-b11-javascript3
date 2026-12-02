### Flowchart

```mermaid
flowchart TB

start@{shape : sm-circ, label : start}
celcius@{shape: lean-r, label : Celcius}
R@{shape: rect, label : Reamur= 4 / 5 * Celcius}
F@{shape: rect, label : Fahrenheit= (9 / 5 * Celcius) + 32}
K@{shape: rect, label : Kelvin= Celcius + 273}
output@{shape: lean-r, label : "Reamur, Fahrenheit, Kelvin"}
stop@{shape: framed-circle, label : Stop}

start--->celcius--->R
celcius--->F
celcius--->K
R--->output
F--->output
K--->output
output--->stop
```