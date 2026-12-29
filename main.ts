let temperatura = 0
BME280.PowerOn()
basic.forever(function () {
    temperatura = BME280.temperature(BME280_T.T_C)
    basic.showNumber(BME280.temperature(BME280_T.T_C))
    basic.pause(500)
})
