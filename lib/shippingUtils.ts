export const PRECIO_ENVIO_GRATIS = 500000;
 
 export  function getProvinciaCode(nombre: string): string | undefined {
    const provincias: Record<string, string> = {
      "ciudad-autonoma-de-buenos-aires": "AR-C",
      "buenos-aires": "AR-B",
      catamarca: "AR-K",
      chaco: "AR-H",
      chubut: "AR-U",
      cordoba: "AR-X",
      corrientes: "AR-W",
      "entre-rios": "AR-E",
      formosa: "AR-P",
      jujuy: "AR-Y",
      "la-pampa": "AR-L",
      "la-rioja": "AR-F",
      mendoza: "AR-M",
      misiones: "AR-N",
      neuquen: "AR-Q",
      "rio-negro": "AR-R",
      Salta: "AR-A",
      "san-juan": "AR-J",
      "san-luis": "AR-D",
      "santa-cruz": "AR-Z",
      "santa-fe": "AR-S",
      "santiago-del-estero": "AR-G",
      "tierra-del-fuego": "AR-V",
      tucuman: "AR-T",
    };

    return provincias[nombre];
  }

  export const provincias: Record<string, string> = {
  "ciudad-autonoma-de-buenos-aires": "AR-C",
  "buenos-aires": "AR-B",
  catamarca: "AR-K",
  chaco: "AR-H",
  chubut: "AR-U",
  cordoba: "AR-X",
  corrientes: "AR-W",
  "entre-rios": "AR-E",
  formosa: "AR-P",
  jujuy: "AR-Y",
  "la-pampa": "AR-L",
  "la-rioja": "AR-F",
  mendoza: "AR-M",
  misiones: "AR-N",
  neuquen: "AR-Q",
  "rio-negro": "AR-R",
  Salta: "AR-A",
  "san-juan": "AR-J",
  "san-luis": "AR-D",
  "santa-cruz": "AR-Z",
  "santa-fe": "AR-S",
  "santiago-del-estero": "AR-G",
  "tierra-del-fuego": "AR-V",
  tucuman: "AR-T",
};