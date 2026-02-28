import { Heading, HStack, Image, Text, VStack, Box } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  return (
    <VStack
      backgroundColor="white"
      borderRadius="xl"
      color="black"
      alignItems="flex-start"
      spacing={0}
    >
      <Image src={imageSrc} borderRadius="xl" alt={title} />
      <Box p={4}>
        <VStack spacing={4} alignItems="flex-start">
          <Heading as="h3" size="md">
            {title}
          </Heading>
          <Text color="#64748b" fontSize="md">
            {description}
          </Text>
          <HStack spacing={2} fontWeight="bold">
            <Text>See more</Text>
            <FontAwesomeIcon icon={faArrowRight} size="1x" />
          </HStack>
        </VStack>
      </Box>
    </VStack>
  );
};

export default Card;