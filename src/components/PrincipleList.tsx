import { List } from "@chakra-ui/react"
import { LuCircleCheck } from "react-icons/lu"

export const PrincipleList = () => {
  return (
    <List.Root gap="2" variant="plain" align="center">
      <List.Item
        data-state="open"
        _open={{
          animation: "fade-in 300ms ease-out",
        }}
      >
        <List.Indicator asChild color="green.500">
          <LuCircleCheck />
        </List.Indicator>
        S - Principio de responsabilidad unica.
      </List.Item>
      <List.Item>
        <List.Indicator asChild color="green.500">
          <LuCircleCheck />
        </List.Indicator>
        O - Principio de abierto cerrado.
      </List.Item>
      <List.Item>
        <List.Indicator asChild color="green.500">
          <LuCircleCheck />
        </List.Indicator>
        L - Principio de Sustitucion.
      </List.Item>
      <List.Item>
        <List.Indicator asChild color="green.500">
          <LuCircleCheck />
        </List.Indicator>
        I - Principio de segregacion de interfaz.
      </List.Item>
      <List.Item>
        <List.Indicator asChild color="green.500">
          <LuCircleCheck />
        </List.Indicator>
        D - Principio de inversion de dependencia.
      </List.Item>
    </List.Root>
  )
}
