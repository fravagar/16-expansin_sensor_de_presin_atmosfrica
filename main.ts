let temperatura = 0
let presion = 0
BME280.PowerOn()
basic.forever(function () {
    presion = BME280.pressure(BME280_P.Pa)
    temperatura = BME280.temperature(BME280_T.T_C)
    basic.showString("T:")
    basic.showString("" + (temperatura))
    basic.pause(1000)
    basic.showString("P:")
    basic.showNumber(presion)
    basic.pause(1000)
})
