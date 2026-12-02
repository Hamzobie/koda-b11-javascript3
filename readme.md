### Flowchart


```mermaid
flowchart LR

start@{shape : sm-circ, label : start}
celcius@{shape: lean-r, label : suhuC}
R@{shape: rect, label : rumusRFK.reamur= 4 / 5 * suhuC}
F@{shape: rect, label : rumusRFK.fahrenheit= (9 / 5 * suhuC) + 32}
K@{shape: rect, label : rumusRFK.kelvin= suhuC + 273}
C1@{shape: diamond, label : "suhuC <= 0"}
C2@{shape: diamond, label : "suhuC > 0 && suhuC < 20"}
C3@{shape: diamond, label : "suhuC >=20 && suhuC <30"}
O1@{shape: lean-r, label : "'Beku konversi ke kelvin : rumusRFK.kelvin'"}
O2@{shape: lean-r, label : "'Dingin konversi ke fahrenheit : rumusRFK.fahrenheit'" }
O3@{shape: lean-r, label : "'Hangat konversi ke reamur : rumusRFK.reamur'"}
O4@{shape: lean-r, label : "'Panas tetap gunakan Celcius : suhuC'"}
stop@{shape: framed-circle, label : Stop}

start--->celcius--->C1
C1--true-->K--->O1--->stop
C1--false-->C2--true-->F--->O2--->stop
C2--false-->C3--true-->R--->O3--->stop
C3--false-->O4--->stop
```