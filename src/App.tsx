
import { Center, Box } from "@chakra-ui/react"

import { Introduction } from "./components/Introduction"
import { ResponsabilityCard } from "./components/ResponsabilityCard"
import { dataCard } from "./data/card-data"
import { Grid, GridItem, Flex } from "@chakra-ui/react"

function App() {
  return (
    <Box position="relative" h="100vh" borderRadius="md">
      
      <Center>
        <Grid>
          <GridItem rowSpan={2} colSpan={1}>
            <Introduction/>
          </GridItem>
        </Grid>
      </Center>

      <Center>
        <Flex gap="4"  >
        {
          dataCard.map((item) => (
            <ResponsabilityCard 
              description={item.description}
              icon={item.icon}
              link={item.link}
              name={item.name}
              key={item.name}
            />
          ))
        }
      </Flex>
      </Center>
    </Box>
  )
}

export default App