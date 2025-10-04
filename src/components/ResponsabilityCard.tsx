import { Card, Avatar, Button, Link } from "@chakra-ui/react"

export interface IResponsabilityCard {
  name: string;
  icon: React.ReactNode;
  description: string;
  link: string;
}

export const ResponsabilityCard = ({
  name,
  icon,
  description,
  link,
}: IResponsabilityCard) => {
  return (
    <Card.Root width="320px">
      <Card.Body gap="2">
        <Avatar.Root size="lg" shape="rounded">
          { icon }
        </Avatar.Root>
        <Card.Title mt="2">{name}</Card.Title>
        <Card.Description>
          {description}
        </Card.Description>
      </Card.Body>
      <Card.Footer justifyContent="flex-end">
        <Link href={link}>
          <Button variant="outline">Ejemplo</Button>
        </Link>
      </Card.Footer>
    </Card.Root>
  )
}