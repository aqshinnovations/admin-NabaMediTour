import React, { useEffect, useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  SimpleGrid,
  Select,
  Image,
  Box,
  useColorModeValue,
} from "@chakra-ui/react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

// Quill modules for Rich Text Editor
const modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "unordered" }],
    ["link", "image"],
    ["clean"],
  ],
};

// Quill formats
const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "list",
  "link",
  "image",
];

// RTL Quill modules for Arabic text
const rtlModules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "unordered" }],
    ["link", "image"],
    ["clean"],
  ],
};

// RTL Quill formats
const rtlFormats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "list",
  "link",
  "image",
];

import { apiPostSecure, apiUrl } from "utils/api";
import { showError, showSucess } from "utils/toast";
import { apiCallSecureGet } from "utils/api";

const AddDoctors = ({ isOpen, onClose, onDoctorAdded }) => {
  const textColor = useColorModeValue("gray.700", "white");
  const [categories, setCategories] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [formData, setFormData] = useState({
    category_id: "",
    name_ar: "",
    name_en: "",
    about_ar: "",
    about_en: "",
    experience_ar: "",
    experience_en: "",
    position_ar: "",
    position_en: "",
    image: [],
  });

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setFormData({
        category_id: "",
        name_ar: "",
        name_en: "",
        about_ar: "",
        about_en: "",
        experience_ar: "",
        experience_en: "",
        position_ar: "",
        position_en: "",
        image: [],
      });
      setImagePreviews([]);
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);

    setFormData((prev) => ({
      ...prev,
      image: files,
    }));

    // Create previews
    const previews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews(previews);
  };

  useEffect(() => {
    CategoryList();
  }, []);

  const CategoryList = () => {
    apiCallSecureGet(
      apiUrl.Category,
      (response) => {
        console.log("Category", response.list);
        setCategories(response.list || []);
      },
      (error) => {
        console.log("error", error);
        setCategories([]);
      },
    );
  };

  /**
   * Check if a value is empty - handles strings, whitespace-only, numbers, and HTML content
   * ReactQuill returns HTML like <p><br></p> when empty
   */
  const isEmpty = (value) => {
    // Handle null, undefined, empty string
    if (!value && value !== 0) return true;

    // Handle numbers (including 0)
    if (typeof value === "number") {
      return false; // 0 is a valid value for experience
    }

    // Handle strings
    if (typeof value === "string") {
      // Check for whitespace-only strings
      if (!value.trim()) return true;
      // Check for ReactQuill empty HTML content
      const cleaned = value
        .replace(/<[^>]*>/g, "")
        .replace(/&nbsp;/g, "")
        .trim();
      return cleaned.length === 0;
    }

    return false;
  };

  const handleAddDoctor = () => {
    if (
      isEmpty(formData.category_id) ||
      isEmpty(formData.name_ar) ||
      isEmpty(formData.name_en) ||
      isEmpty(formData.about_ar) ||
      isEmpty(formData.about_en) ||
      isEmpty(formData.experience_ar) ||
      isEmpty(formData.experience_en) ||
      isEmpty(formData.position_ar) ||
      isEmpty(formData.position_en)
    ) {
      showError("All fields are required");
      return;
    }

    const form = new FormData();

    // Category
    form.append("category_id", formData.category_id);

    // Names
    form.append("name_ar", formData.name_ar);
    form.append("name_en", formData.name_en);

    // About
    form.append("about_ar", formData.about_ar);
    form.append("about_en", formData.about_en);

    // Experience
    form.append("experience_ar", formData.experience_ar);
    form.append("experience_en", formData.experience_en);

    // Position
    form.append("position_ar", formData.position_ar);
    form.append("position_en", formData.position_en);

    // Images
    formData.image.forEach((file) => {
      form.append("image", file);
    });

    // Debug FormData
    console.log("----- Doctor FormData -----");

    form.forEach((value, key) => {
      console.log(key, value);
    });

    apiPostSecure(
      apiUrl.Doctors,
      form,
      (res) => {
        console.log("Doctor Added:", res);

        showSucess("Doctor Added Successfully! 🎉");

        onClose();

        if (onDoctorAdded) {
          onDoctorAdded();
        }
      },
      (error) => {
        console.log("Doctor Add Error:", error);

        showError(error || "Something went wrong");
      },
      true,
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="xl">
      <ModalOverlay />

      <ModalContent maxW="900px">
        <ModalHeader>Add New Doctor</ModalHeader>

        <ModalCloseButton color="red.500" />

        <ModalBody>
          <Flex direction="column" w="100%" p="20px">
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
              {/* English Name */}
              <FormControl>
                <FormLabel>English Name</FormLabel>

                <Input
                  name="name_en"
                  value={formData.name_en}
                  onChange={handleChange}
                  placeholder="Dr. Sarah Khalid"
                />
              </FormControl>

              {/* Arabic Name */}
              <FormControl>
                <FormLabel>Arabic Name</FormLabel>

                <Input
                  name="name_ar"
                  value={formData.name_ar}
                  onChange={handleChange}
                  placeholder="د. سارة خالد"
                />
              </FormControl>

              {/* English About */}
              <FormControl>
                <FormLabel>English About</FormLabel>

                <ReactQuill
                  value={formData.about_en}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      about_en: value,
                    }))
                  }
                  modules={modules}
                  formats={formats}
                  theme="snow"
                  style={{ height: "150px", overflow: "auto" }}
                />
              </FormControl>

              {/* Arabic About */}
              <FormControl>
                <FormLabel>Arabic About</FormLabel>

                <ReactQuill
                  value={formData.about_ar}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      about_ar: value,
                    }))
                  }
                  modules={rtlModules}
                  formats={rtlFormats}
                  theme="snow"
                  style={{
                    height: "150px",
                    direction: "rtl",
                    overflow: "auto",
                  }}
                />
              </FormControl>

              {/* English Experience */}
              <FormControl>
                <FormLabel>English Experience</FormLabel>

                <Input
                  type="text"
                  name="experience_en"
                  value={formData.experience_en}
                  onChange={handleChange}
                  placeholder="10+"
                />
              </FormControl>

              {/* Arabic Experience */}
              <FormControl>
                <FormLabel>Arabic Experience</FormLabel>

                <Input
                  type="text"
                  name="experience_ar"
                  value={formData.experience_ar}
                  onChange={handleChange}
                  placeholder="10+"
                />
              </FormControl>

              {/* English Position */}
              <FormControl>
                <FormLabel>English Position</FormLabel>

                <Input
                  name="position_en"
                  value={formData.position_en}
                  onChange={handleChange}
                  placeholder="Consultant Neurosurgeon"
                />
              </FormControl>

              {/* Arabic Position */}
              <FormControl>
                <FormLabel>Arabic Position</FormLabel>

                <Input
                  name="position_ar"
                  value={formData.position_ar}
                  onChange={handleChange}
                  placeholder="استشاري جراحة الأعصاب"
                />
              </FormControl>

              {/* Image */}
              <FormControl>
                <FormLabel>Doctor Image</FormLabel>

                {imagePreviews.length > 0 && (
                  <Box mb={3} maxH="150px" overflow="auto">
                    <Flex wrap="wrap" gap={2}>
                      {imagePreviews.map((preview, index) => (
                        <Image
                          key={index}
                          src={preview}
                          alt={`Preview ${index + 1}`}
                          width="100px"
                          height="100px"
                          objectFit="cover"
                          borderRadius="10px"
                          border="1px solid"
                          borderColor="gray.200"
                        />
                      ))}
                    </Flex>
                  </Box>
                )}

                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                />
              </FormControl>
              {/* Category */}

              <FormControl>
                <FormLabel>Category</FormLabel>

                <Select
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleChange}
                  placeholder="Select Category"
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name_en}
                    </option>
                  ))}
                </Select>
              </FormControl>
            </SimpleGrid>

            {/* Buttons */}
            <Flex mt={6} justify="flex-end" gap={3}>
              <Button onClick={onClose}>Cancel</Button>

              <Button colorScheme="blue" onClick={handleAddDoctor}>
                ADD Doctor
              </Button>
            </Flex>
          </Flex>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default AddDoctors;
