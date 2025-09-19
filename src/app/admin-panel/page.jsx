"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  HStack as Hflex,
  Text,
  VStack,
  HStack,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Image,
  Input,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  FormControl,
  FormLabel,
  Select,
  useDisclosure,
} from "@chakra-ui/react";
import { useState } from "react";

const approvalData = [
  { name: "Murilo Inácio", permission: "Admin", date: "01/09/2025" },
  { name: "Joseph Santos", permission: "Avaliador", date: "20/08/2025" },
  { name: "Amanda Garcia", permission: "Avaliador", date: "20/08/2025" },
  { name: "Richard Flores", permission: "Admin", date: "15/08/2025" },
];

export default function AdminPage() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selected, setSelected] = useState(null);

  const handleDetails = (item) => {
    setSelected(item);
    onOpen();
  };

  const [language, setLanguage] = useState("PT");

  return (
    <Box bg="gray.50" minH="100vh">
      {/* --- HEADER --- */}
      <Box bg="white" w="100%" borderBottomWidth="1px" borderColor="gray.200">
        <Flex
          maxW="1280px"
          mx="auto"
          px={{ base: 4, md: 8 }}
          py={3}
          justifyContent="space-between"
          alignItems="center"
        >
          <HStack spacing={4}>
            <Image src="\sdx.png" alt="Sodexo Logo" h="24px" />
            <Text fontWeight="bold" color="gray.800">
              Image Generator
            </Text>
          </HStack>
          <Hflex>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
            </svg>

            <Button
              colorScheme="gray"
              size="sm"
              variant="outline"
              onClick={() =>
                setLanguage((prev) => (prev === "PT" ? "EN" : "PT"))
              }
            >
              {language}
            </Button>
          </Hflex>
        </Flex>
      </Box>

      {/* --- CONTEÚDO PRINCIPAL --- */}
      <VStack
        maxW="1280px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        py={{ base: 8, md: 10 }}
        w="100%"
        align="flex-start"
        spacing={8}
      >
        <Box w="100%">
          <Heading as="h1" size="lg" fontWeight="bold" color="gray.800">
            Painel admin
          </Heading>
          <Text color="gray.500" mt={2} fontSize="md">
            Gerencie as permissões dos funcionários
          </Text>
        </Box>

        {/* --- Seção de Filtros --- */}
        <HStack w="100%" spacing={4}>
          <Input
            placeholder="Digite o nome do funcionário"
            size="md"
            bg="white"
            flex="1"
          />
          <Button size="md" px={8}>
            Filtrar
          </Button>
        </HStack>

        {/* --- Tabela de Aprovações --- */}
        <TableContainer
          bg="white"
          borderRadius="lg"
          w="100%"
          borderWidth="1px"
          borderColor="gray.200"
        >
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th
                  width="40%"
                  textTransform="none"
                  fontWeight="semibold"
                  color="gray.600"
                >
                  Nome
                </Th>
                <Th textTransform="none" fontWeight="semibold" color="gray.600">
                  Permissão
                </Th>
                <Th
                  textTransform="none"
                  fontWeight="semibold"
                  color="gray.600"
                  textAlign="right"
                >
                  Ação
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {approvalData.map((item, index) => (
                <Tr key={index} _hover={{ bg: "gray.50" }}>
                  <Td color="gray.700">{item.name}</Td>
                  <Td color="gray.700">{item.permission}</Td>
                  <Td textAlign="right">
                    <Button
                      size="sm"
                      variant="ghost"
                      bg="gray.100"
                      _hover={{ bg: "gray.200" }}
                      onClick={() => handleDetails(item)}
                    >
                      Detalhes
                    </Button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      </VStack>

      {/* --- MODAL DE DETALHES --- */}
      <Modal isOpen={isOpen} onClose={onClose} isCentered size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader fontWeight="bold" color="gray.800">
            Editar dados
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <HStack spacing={6}>
              <FormControl>
                <FormLabel fontSize="sm" color="gray.600">
                  Nome do funcionário
                </FormLabel>
                <Input value={selected?.name || ""} isReadOnly />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" color="gray.600">
                  Nível de permissão
                </FormLabel>
                <Select value={selected?.permission || ""} isReadOnly>
                  <option value="Admin">Admin</option>
                  <option value="Avaliador">Avaliador</option>
                </Select>
              </FormControl>
            </HStack>
          </ModalBody>
          <ModalFooter>
            <Button colorScheme="green" onClick={onClose}>
              Salvar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
