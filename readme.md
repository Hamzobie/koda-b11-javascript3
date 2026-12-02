### Flowchart

```mermaid
flowchart TB

start@{shape : sm-circ, label : start}
celcius@{shape: lean-r, label : celcius}
R@{shape: rect, label : reamur= 4 / 5 * celcius}
F@{shape: rect, label : fahrenheit= (9 / 5 * celcius) + 32}
K@{shape: rect, label : kelvin= celcius + 273}
container@{label: "hasilKonversi = [reamur, fahrenheit, kelvin]"}
output@{shape: lean-r, label : hasilKonversi}
stop@{shape: framed-circle, label : Stop}

start--->celcius--->R
celcius--->F
celcius--->K
R--->container
F--->container
K--->container
container--->output
output--->stop
```