"use client";

import {
  Box,
  Button,
  Flex,
  Grid,
  GridItem,
  Heading,
  Select as ChakraSelect,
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
  Link as A,
} from "@chakra-ui/react";
import { useState } from "react";
import Select from "react-select";

const approvalData = [
  { id: 1, name: "Strogonoff de frango", variations: 10, date: "01/09/2025" },
  { id: 2, name: "Feijoada", variations: 20, date: "20/08/2025" },
  { id: 3, name: "Bife à rolê", variations: 50, date: "20/08/2025" },
  { id: 4, name: "Parmegiana de frango", variations: 70, date: "15/08/2025" },
  { id: 5, name: "Kibe ao Molho de Limão", variations: 20, date: "20/08/2025" },
];

export default function PriorityApprovalsPage() {
  const [language, setLanguage] = useState("PT");
  // --- Estado da Paginação ---
  // const [currentPage, setCurrentPage] = useState(1);
  // const itemsPerPage = 5;

  // const totalPages = Math.ceil(approvalData.length / itemsPerPage);
  // const indexOfLastItem = currentPage * itemsPerPage;
  // const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  // const currentItems = approvalData.slice(indexOfFirstItem, indexOfLastItem);

  // const handleNextPage = () => {
  //   setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  // };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const [selectedIds, setSelectedIds] = useState([]);

  const idOptions = [
  { value: 'ID-001', label: 'ID-001' },
  { value: 'ID-002', label: 'ID-002' },
  { value: 'ID-003', label: 'ID-003' },
  { value: 'ID-004', label: 'ID-004' },
  { value: 'ID-005', label: 'ID-005' },
];
  return (
    
    <Box bg="gray.50" minH="100vh">
      {/* --- HEADER --- */}
      <Box bg="white" w="100%" borderBottomWidth="1px" borderColor="gray.200">
        {/* Contêiner centralizado que será REPETIDO abaixo */}
        <Flex
          maxW="1280px"
          mx="auto"
          px={{ base: 4, md: 8 }} // Padding fica DENTRO do contêiner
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
          <HStack>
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
          </HStack>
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
            Aprovações prioritárias
          </Heading>
          <Text color="gray.500" mt={2} fontSize="md">
            Selecione uma linha da tabela ou use um filtro para validar as imagens
          </Text>
        </Box>

        {/* --- Seção de Filtros --- */}
        <Grid
          w="100%"
          templateColumns={{
            base: "repeat(1, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(6, 1fr)",
          }}
          gap={6}
          alignItems="flex-end"
        >
          <GridItem>
            <Text fontSize="sm" color="gray.600" mb={2}>
              Selecione a região
            </Text>
            <ChakraSelect size="md" bg="white" defaultValue="regiao1">
              <option value="regiao1">Região 1</option>
            </ChakraSelect>
          </GridItem>
          <GridItem>
            <Text fontSize="sm" color="gray.600" mb={2}>
              Selecione o segmento
            </Text>
            <ChakraSelect size="md" bg="white" defaultValue="segmento1">
              <option value="segmento1">Segmento 1</option>
            </ChakraSelect>
          </GridItem>
          <GridItem>
            <Text fontSize="sm" color="gray.600" mb={2}>
              Selecione a filial
            </Text>
            <ChakraSelect size="md" bg="white" defaultValue="filial1">
              <option value="filial1">CL 1</option>
            </ChakraSelect>
          </GridItem>
          <GridItem>
            <Text fontSize="sm" color="gray.600" mb={2}>
              Máximo de variações
            </Text>
            <ChakraSelect size="md" bg="white" defaultValue="20">
              <option value="20">20</option>
            </ChakraSelect>
          </GridItem>
          <GridItem>
            <Button
              w="100%"
              size="md"
              bg="gray.100"
              _hover={{ bg: "gray.200" }}
            >
              Filtrar
            </Button>
          </GridItem>
        </Grid>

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
                  width="10%"
                  textTransform="none"
                  fontWeight="semibold"
                  color="gray.600"
                >
                  ID
                </Th>
                <Th
                  width="40%"
                  textTransform="none"
                  fontWeight="semibold"
                  color="gray.600"
                >
                  Nome comercial
                </Th>
                <Th textTransform="none" fontWeight="semibold" color="gray.600">
                  Total de variações
                </Th>
                <Th textTransform="none" fontWeight="semibold" color="gray.600">
                  Data da solicitação
                </Th>
                <Th textTransform="none" fontWeight="semibold" color="gray.600">
                  Ação
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {approvalData.map((item, index) => (
                <Tr key={index} _hover={{ bg: "gray.50" }}>
                  <Td color="gray.700">{item.id}</Td>
                  <Td color="gray.700">{item.name}</Td>
                  <Td color="gray.700">{item.variations}</Td>
                  <Td color="gray.700">{item.date}</Td>
                  <Td>
                    <Button
                      size="sm"
                      variant="ghost"
                      bg="gray.100"
                      _hover={{ bg: "gray.200" }}
                    >
                      <A href="/approval-details">Detalhes</A>
                    </Button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
        {/* <Box className="w-full flex justify-end items-center pt-4">
          <HStack>
            <Button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Anterior
            </Button>
            <Text className="text-sm text-gray-700">
              Página {currentPage} de {totalPages}
            </Text>
            <Button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Próxima
            </Button>
          </HStack>
        </Box> */}
      </VStack>
    </Box>
  );
}
