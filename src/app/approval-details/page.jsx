"use client";

import {
  Box,
  Button,
  Flex,
  Grid,
  GridItem,
  Heading,
  Text,
  VStack,
  HStack,
  Image,
  Icon,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Textarea,
} from "@chakra-ui/react";
import {
  IoIosRemoveCircleOutline,
  IoIosCheckmarkCircleOutline,
} from "react-icons/io";
import { useState } from "react";

// --- DADOS MOCKADOS ---

const preparationData = {
  name: "Kibe ao Molho de Limão",
  images: [
    { id: 1, src: "/kibe.png" },
    { id: 2, src: "/kibe-stable.png" },
  ],
  removedIngredients: [
    "Sal",
    "Óleo",
    "Azeite",
    "Alho",
    "Pimenta-do-reino",
    "Vinagre",
    "Colorau",
  ],
  keptIngredients: [
    "Kibe",
    "Molho de limão",
    "Hortelã",
    "Caldo de carne",
    "Cebolinha",
    "Salsinha",
    "Folha de louro",
  ],
};

// --- COMPONENTE AUXILIAR PARA ITEM DE INGREDIENTE ---
const IngredientItem = ({ name, isRemoved }) => (
  <HStack
    w="100%"
    p={3}
    borderRadius="lg"
    bg={isRemoved ? "red.50" : "gray.50"}
    spacing={3}
  >
    <Icon
      as={isRemoved ? IoIosRemoveCircleOutline : IoIosCheckmarkCircleOutline}
      color={isRemoved ? "red.500" : "green.500"}
      boxSize={6}
    />
    <Text fontSize="md" color="gray.700">
      {name}
    </Text>
  </HStack>
);

export default function PreparationPage() {
const [language, setLanguage] = useState("PT");
  const [selectedImage, setSelectedImage] = useState(null);

  const {
    isOpen: isConfirmationOpen,
    onOpen: onConfirmationOpen,
    onClose: onConfirmationClose,
  } = useDisclosure();

  // Controles do segundo modal (recusa)
  // const {
  //   isOpen: isRejectionOpen,
  //   onOpen: onRejectionOpen,
  //   onClose: onRejectionClose,
  // } = useDisclosure();

  // Função para abrir o modal de confirmação com a imagem certa
  // const handleImageClick = (imageUrl) => {
  //   setSelectedImage(imageUrl);
  //   onConfirmationOpen();
  // };

  // Função para fechar o modal de confirmação e abrir o de recusa
  const handleRejectClick = () => {
    onConfirmationClose();
    onRejectionOpen();
  };

  const handleImageClick = (imageSrc) => {
    // Alterna a seleção: se a imagem clicada já estiver selecionada, desmarca; senão, seleciona.
    setSelectedImage(selectedImage === imageSrc ? null : imageSrc);
  };

  const handleApprove = () => {
    alert(`Imagem aprovada: ${selectedImage}`);
  };

  const handleReject = () => {
    alert("Imagens recusadas.");
    setSelectedImage(null);
  };

  const [isRejectionOpen, setIsRejectionOpen] = useState(false);

  return (
    <Box bg="#F8F9FA" minH="100vh">
      {/* --- HEADER --- */}
      <Box bg="white" borderBottomWidth="1px" borderColor="gray.200">
        <Flex
          maxW="1280px"
          mx="auto"
          px={{ base: 4, md: 8 }}
          py={3}
          justifyContent="space-between"
          alignItems="center"
        >
          <HStack spacing={4}>
            <Image src="/sdx.png" alt="Sodexo Logo" h="24px" />
            <Text fontWeight="bold" color="gray.700">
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
      <Flex
        maxW="1280px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        py={{ base: 6, md: 12 }}
        direction={{ base: "column", lg: "row" }}
        gap={{ base: 8, lg: 12 }}
        align="flex-start"
      >
        {/* --- COLUNA ESQUERDA (IMAGENS) --- */}
        <Box p={{ base: 4, md: 8 }} w={{ base: "100%", lg: "70%" }} mx="auto">
          <VStack align="flex-start" spacing={2} mb={6}>
            <Heading fontSize="25px" color="gray.700">
              Linha Sabor Brasil - {preparationData.name}
            </Heading>
            <Text color="gray.500" fontSize="14px">
              Sua seleção será exibida como a foto de capa
            </Text>
          </VStack>

          <Grid
            w="100%"
            templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)" }}
            gap={6}
          >
            {preparationData.images.map((image) => (
              <GridItem
                key={image.id}
                borderRadius="xl"
                overflow="hidden"
                aspectRatio={1}
                bg="gray.50"
                transition="all 0.2s ease-in-out"
                cursor="pointer"
                border="2px solid"
                borderColor={
                  selectedImage === image.src ? "#38A169" : "transparent"
                }
                _hover={{
                  boxShadow: "md",
                  transform: "translateY(-3px)",
                }}
                onClick={() => handleImageClick(image.src)}
                position="relative"
              >
                <Image
                  src={image.src}
                  alt={`Imagem ${image.id}`}
                  objectFit="cover"
                  w="100%"
                  h="100%"
                />
              </GridItem>
            ))}
          </Grid>

          {selectedImage && (
            <HStack spacing={4} mt={8} justify="center" w="100%">
              <Button
                onClick={handleApprove}
                bg="green.100"
                  color="green.600"
                  _hover={{ bg: "green.200" }}
                w={{ base: "50px", lg:"50px" }}
                flexGrow={{ base: 1, sm: 0.4, md: 0.3 }}
                py={6}
              >
                Aprovar imagem
              </Button>
              <Button
                onClick={() => setIsRejectionOpen(true)}
                bg="red.100"
                  color="red.600"
                  _hover={{ bg: "red.200" }}
                w={{ base: "50px", lg:"50px" }}
                flexGrow={{ base: 1, sm: 0.4, md: 0.3 }}
                py={6}
              >
                Gerar novas imagens
              </Button>
            </HStack>
          )}
        </Box>

        {/* --- COLUNA DIREITA (INGREDIENTES) --- */}
        <Box
          flex={1}
          bg="white"
          p={{ base: 4, md: 8 }}
          borderRadius="xl"
          boxShadow="lg"
          w={{ base: "100%", lg: "30%" }}
          h={{ base: "auto", md: "500px", lg: "600px" }}
          minH={{ base: "300px", md: "500px", lg: "600px" }}
          overflowY="auto"
        >
          <VStack align="flex-start" spacing={8}>
            <Heading as="h2" size="md" color="gray.800">
              Ingredientes
            </Heading>
            <VStack align="flex-start" w="100%" spacing={4}>
              <Text fontWeight="semibold" color="gray.600">
                Mantidos
              </Text>
              <VStack w="100%" spacing={3}>
                {preparationData.keptIngredients.map((name) => (
                  <IngredientItem key={name} name={name} />
                ))}
              </VStack>
            </VStack>
            <VStack align="flex-start" w="100%" spacing={4}>
              <Text fontWeight="semibold" color="gray.600">
                Removidos
              </Text>
              <VStack w="100%" spacing={3}>
                {preparationData.removedIngredients.map((name) => (
                  <IngredientItem key={name} name={name} isRemoved />
                ))}
              </VStack>
            </VStack>
          </VStack>
        </Box>
      </Flex>

      {/* --- MODAL DE CONFIRMAÇÃO --- */}
      <Modal
        isOpen={isConfirmationOpen}
        onClose={onConfirmationClose}
        isCentered
        size="xl"
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader fontWeight="bold" color="gray.800" textAlign="center">
            Confirmar seleção
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4} align="center">
              <Image
                src={selectedImage}
                alt="Imagem para seleção"
                boxSize="200px"
                objectFit="contain"
                borderRadius="5px"
              />
              <Text color="gray.500">
                Deseja selecionar esta imagem como principal para o item?
              </Text>
              <VStack spacing={2}>
                <Button
                  bg="green.100"
                  color="green.600"
                  _hover={{ bg: "green.200" }}
                  width="200px"
                  onClick={onConfirmationClose}
                >
                  Aceitar imagem
                </Button>
                <Text color="gray.500" fontSize="sm">
                  OU
                </Text>
                <Button
                  bg="red.100"
                  color="red.600"
                  _hover={{ bg: "red.200" }}
                  width="200px"
                  onClick={handleRejectClick}
                >
                  Recusar imagem
                </Button>
              </VStack>
            </VStack>
          </ModalBody>
          <ModalFooter />
        </ModalContent>
      </Modal>

      {/* --- MODAL DE RECUSA (ADICIONADO) --- */}
      <Modal
        isOpen={isRejectionOpen}
        onClose={() => setIsRejectionOpen(false)}
        isCentered
        size="xl"
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader fontWeight="bold" color="gray.800" textAlign="center">
            Motivo da recusa
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4} align="center">
              <HStack>
 <Image
                src="/kibe.png"
                alt="Imagem para seleção"
                boxSize="200px"
                objectFit="contain"
                borderRadius="5px"
              />
              <Image
                src="/kibe-stable.png"
                alt="Imagem para seleção"
                boxSize="200px"
                objectFit="contain"
                borderRadius="5px"
              />
              </HStack>
             
              <VStack spacing={4} w="100%">
                <Text color="gray.500">
                  Explique o motivo para recusa das imagens
                </Text>
                <Textarea
                  w="300px"
                  placeholder="Ex: Não gostei da iluminação e do ângulo da imagem. Poderia melhorar."
                />
                <Button
                  bg="green.100"
                  color="green.600"
                  _hover={{ bg: "green.200" }}
                  width="200px"
                >
                  Enviar
                </Button>
              </VStack>
            </VStack>
          </ModalBody>
          <ModalFooter />
        </ModalContent>
      </Modal>
    </Box>
  );
}
