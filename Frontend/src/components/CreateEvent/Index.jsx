import React from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import useEventForm from "../../hooks/useEventForm";
import FormHeader from "./FormHeader";
import BasicInformation from "./BasicInformation";
import DateTimeSection from "./DateTimeSection";
import LocationSection from "./LocationSection";
import ImageUpload from "./ImageUpload";
import OrganizerPricing from "./OrganizerPricing";
import FormActions from './FormAction'
const Index = () => {
  const navigate = useNavigate();
  const {
    formData,
    image,
    imagePreview,
    isSubmitting,
    handleInputChange,
    handleImageChange,
    removeImage,
    setIsSubmitting
  } = useEventForm();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });
      if (image) formDataToSend.append("image", image);

      const res = await API.post("/event/create", formDataToSend);
      console.log(res);
      alert("Event created successfully!");
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create event");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent py-10 px-4 sm:px-6 lg:px-8 font-[poppinsRegular]">
      <div className="max-w-3xl my-17 mx-auto">
        <FormHeader />

        <div className="bg-transparent rounded-lg shadow-sm border border-gray-700">
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <BasicInformation
              formData={formData}
              handleInputChange={handleInputChange}
            />

            <DateTimeSection
              formData={formData}
              handleInputChange={handleInputChange}
            />

            <LocationSection
              location={formData.location}
              handleInputChange={handleInputChange}
            />

            <ImageUpload
              imagePreview={imagePreview}
              handleImageChange={handleImageChange}
              removeImage={removeImage}
            />

            <OrganizerPricing
              formData={formData}
              handleInputChange={handleInputChange}
            />

            <FormActions
              isSubmitting={isSubmitting}
              onCancel={() => navigate("/")}
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default Index;
