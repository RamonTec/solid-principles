import { Badge, Center } from "@chakra-ui/react"
import { Highlight } from "@chakra-ui/react"

export const Introduction = () => {
  return (
    <>
      <Center>
        <Badge colorPalette="blue" borderRadius="full">Principios en diseño de software</Badge>
      </Center>

      

      <h5>Entendiendo los principios <Highlight styles={{ px: "0.5", bg: "orange.subtle", color: "orange.fg" }} query="SOLID">SOLID</Highlight></h5>

      <span>
        Los principios solid son una serie de conceptos que buscan a mejorar la escalabilidad y mantenibilidad en nuestro
        codigo, nosotros como diseñadores de sistemas debemos de buscar un equilibrio entre lo claro, sencillo y eficiente.
        Si bien podemos aplicar estos conceptos al pie de la letra debemos de pensar que tan profundo debemos ir para no hacer
        las cosas mas complicadas de lo que deberia de ser.

        Los principios solid como diseño de aplicaciones:

      </span>
    </>
  )
}