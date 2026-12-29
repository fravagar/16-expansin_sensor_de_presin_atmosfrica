let presion = 0
let temperatura = 0
BME280.PowerOn()
basic.forever(function () {
    temperatura = BME280.temperature(BME280_T.T_C)
    presion = BME280.pressure(BME280_P.Pa)
    basic.showNumber(BME280.temperature(BME280_T.T_C))
    basic.pause(500)
    basic.showString("-------")
    basic.showNumber(BME280.pressure(BME280_P.Pa))
    basic.clearScreen()
})
