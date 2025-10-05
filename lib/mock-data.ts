// Datos simulados para el dashboard - En producción, estos vendrían de una API o base de datos

export const departamentos = [
  "TODOS",
  "LIMA",
  "AREQUIPA",
  "CUSCO",
  "LA LIBERTAD",
  "PIURA",
  "JUNÍN",
  "LAMBAYEQUE",
  "CAJAMARCA",
  "PUNO",
  "ANCASH",
  "ICA",
  "HUÁNUCO",
  "LORETO",
  "AYACUCHO",
  "SAN MARTÍN",
  "UCAYALI",
  "TACNA",
  "MOQUEGUA",
  "TUMBES",
]

export const anios = ["TODOS", "2018", "2019", "2020", "2021", "2022", "2023", "2024"]

export const meses = [
  "TODOS",
  "ENERO",
  "FEBRERO",
  "MARZO",
  "ABRIL",
  "MAYO",
  "JUNIO",
  "JULIO",
  "AGOSTO",
  "SEPTIEMBRE",
  "OCTUBRE",
  "NOVIEMBRE",
  "DICIEMBRE",
]

export const tiposDelito = [
  "TODOS",
  "ROBO",
  "HURTO",
  "VIOLENCIA FAMILIAR",
  "ESTAFA",
  "LESIONES",
  "HOMICIDIO",
  "VIOLACIÓN",
  "SECUESTRO",
  "EXTORSIÓN",
]

// Función para generar datos de crímenes por año
export function getCrimenesAnuales(filters: any) {
  const baseData = [
    { anio: "2018", total: 45230, robo: 15420, hurto: 12340, violencia: 8450, otros: 9020 },
    { anio: "2019", total: 48560, robo: 16780, hurto: 13120, violencia: 9230, otros: 9430 },
    { anio: "2020", total: 42180, robo: 14230, hurto: 11450, violencia: 8120, otros: 8380 },
    { anio: "2021", total: 51340, robo: 18450, hurto: 14230, violencia: 9780, otros: 8880 },
    { anio: "2022", total: 56780, robo: 20340, hurto: 15670, violencia: 10450, otros: 10320 },
    { anio: "2023", total: 59230, robo: 21780, hurto: 16340, violencia: 10890, otros: 10220 },
    { anio: "2024", total: 62450, robo: 23120, hurto: 17230, violencia: 11450, otros: 10650 },
  ]

  if (filters.departamento !== "TODOS") {
    return baseData.map((d) => ({
      ...d,
      total: Math.floor(d.total * 0.15),
      robo: Math.floor(d.robo * 0.15),
      hurto: Math.floor(d.hurto * 0.15),
      violencia: Math.floor(d.violencia * 0.15),
      otros: Math.floor(d.otros * 0.15),
    }))
  }

  return baseData
}

// Función para generar datos mensuales
export function getCrimenesMensuales(filters: any) {
  const mesesData = [
    { mes: "ENE", total: 4850, robo: 1780, hurto: 1340 },
    { mes: "FEB", total: 4620, robo: 1650, hurto: 1280 },
    { mes: "MAR", total: 5120, robo: 1890, hurto: 1420 },
    { mes: "ABR", total: 4980, robo: 1820, hurto: 1380 },
    { mes: "MAY", total: 5340, robo: 1980, hurto: 1490 },
    { mes: "JUN", total: 5180, robo: 1920, hurto: 1440 },
    { mes: "JUL", total: 5450, robo: 2050, hurto: 1520 },
    { mes: "AGO", total: 5280, robo: 1960, hurto: 1470 },
    { mes: "SEP", total: 5120, robo: 1890, hurto: 1420 },
    { mes: "OCT", total: 5380, robo: 2010, hurto: 1500 },
    { mes: "NOV", total: 5240, robo: 1940, hurto: 1460 },
    { mes: "DIC", total: 5890, robo: 2230, hurto: 1650 },
  ]

  if (filters.departamento !== "TODOS") {
    return mesesData.map((d) => ({
      ...d,
      total: Math.floor(d.total * 0.15),
      robo: Math.floor(d.robo * 0.15),
      hurto: Math.floor(d.hurto * 0.15),
    }))
  }

  return mesesData
}

// Función para obtener datos por departamento
export function getCrimenesPorDepartamento(filters: any) {
  const baseData = [
    { departamento: "LIMA", total: 28450, tasa: 8.5, variacion: 12.3 },
    { departamento: "AREQUIPA", total: 8230, tasa: 6.2, variacion: 8.7 },
    { departamento: "CUSCO", total: 6780, tasa: 5.8, variacion: -2.4 },
    { departamento: "LA LIBERTAD", total: 7890, tasa: 7.1, variacion: 15.6 },
    { departamento: "PIURA", total: 6340, tasa: 5.4, variacion: 6.8 },
    { departamento: "JUNÍN", total: 4560, tasa: 4.2, variacion: 3.2 },
    { departamento: "LAMBAYEQUE", total: 5120, tasa: 5.8, variacion: 9.4 },
    { departamento: "CAJAMARCA", total: 3890, tasa: 3.9, variacion: -1.2 },
    { departamento: "PUNO", total: 4230, tasa: 4.5, variacion: 4.5 },
    { departamento: "ANCASH", total: 3780, tasa: 4.1, variacion: 7.8 },
  ]

  return baseData
}

// Función para obtener tipos de delitos
export function getTiposDelito(filters: any) {
  const baseData = [
    { tipo: "ROBO", cantidad: 23120, porcentaje: 37.0 },
    { tipo: "HURTO", cantidad: 17230, porcentaje: 27.6 },
    { tipo: "VIOLENCIA FAMILIAR", cantidad: 11450, porcentaje: 18.3 },
    { tipo: "ESTAFA", cantidad: 4560, porcentaje: 7.3 },
    { tipo: "LESIONES", cantidad: 3450, porcentaje: 5.5 },
    { tipo: "OTROS", cantidad: 2640, porcentaje: 4.3 },
  ]

  if (filters.tipoDelito !== "TODOS") {
    return baseData.filter((d) => d.tipo === filters.tipoDelito)
  }

  return baseData
}

// Función para obtener datos de percepción
export function getPercepcionSeguridad(filters: any) {
  return [
    { departamento: "LIMA", inseguridad: 78.5, confianzaPNP: 32.4, victimizacion: 42.3 },
    { departamento: "AREQUIPA", inseguridad: 65.2, confianzaPNP: 45.6, victimizacion: 35.8 },
    { departamento: "CUSCO", inseguridad: 58.9, confianzaPNP: 52.3, victimizacion: 28.4 },
    { departamento: "LA LIBERTAD", inseguridad: 72.4, confianzaPNP: 38.7, victimizacion: 39.2 },
    { departamento: "PIURA", inseguridad: 61.3, confianzaPNP: 48.9, victimizacion: 31.5 },
  ]
}

// Función para obtener correlaciones
export function getCorrelaciones() {
  return [
    { x: 78.5, y: 28450, departamento: "LIMA" },
    { x: 65.2, y: 8230, departamento: "AREQUIPA" },
    { x: 58.9, y: 6780, departamento: "CUSCO" },
    { x: 72.4, y: 7890, departamento: "LA LIBERTAD" },
    { x: 61.3, y: 6340, departamento: "PIURA" },
    { x: 55.7, y: 4560, departamento: "JUNÍN" },
    { x: 68.2, y: 5120, departamento: "LAMBAYEQUE" },
    { x: 52.4, y: 3890, departamento: "CAJAMARCA" },
    { x: 54.8, y: 4230, departamento: "PUNO" },
    { x: 59.3, y: 3780, departamento: "ANCASH" },
  ]
}

// Función para obtener mapa de calor por hora y día
export function getMapaCalor() {
  const dias = ["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"]
  const horas = Array.from({ length: 24 }, (_, i) => i)

  return dias.flatMap((dia) =>
    horas.map((hora) => ({
      dia,
      hora,
      incidentes: Math.floor(Math.random() * 100) + 20,
    })),
  )
}
