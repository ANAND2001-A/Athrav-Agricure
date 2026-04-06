import React from "react";
import { useAppContext } from "../context/AppContext";
import InputField from "./InputField";
import SelectField from "./SelectField";
import TextAreaField from "./TextAreaField";
import {
  countries,
  getStatesForCountry,
  getDistrictsForState,
} from "../data/locationData";
import { productCategories } from "../data/productsData";
import { CheckCircle, Loader } from "lucide-react";

const InquiryForm = () => {
  const {
    state,
    updateFormField,
    updateCountry,
    updateState,
    setFormErrors,
    setSubmitting,
    setSubmitSuccess,
    resetForm,
  } = useAppContext();

  const { formData, formErrors, isSubmitting, submitSuccess } = state;

  const businessTypes = [
    "Franchise Partner",
    "Distributor",
    "Dealer",
    "Retailer",
    "Bulk Purchase",
    "Institutional Buyer",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    updateFormField(name, value);
  };

  const handleCountryChange = (e) => {
    updateCountry(e.target.value);
  };

  const handleStateChange = (e) => {
    updateState(e.target.value);
  };

  const validateForm = () => {
    const errors = {};

    const cleanedPhone = (formData.contactNumber || "").replace(/\D/g, "");
    const cleanedEmail = (formData.email || "").trim();
    const cleanedPincode = (formData.pincode || "").trim();
    const cleanedGST = (formData.gstNumber || "").trim();

    if (!formData.fullName?.trim()) {
      errors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 3) {
      errors.fullName = "Please enter a valid full name";
    }

    if (!cleanedPhone) {
      errors.contactNumber = "Contact number is required";
    } else if (!/^\d{10}$/.test(cleanedPhone)) {
      errors.contactNumber = "Please enter a valid 10-digit mobile number";
    }

    if (!cleanedEmail) {
      errors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      errors.email = "Please enter a valid email address";
    }

    if (!formData.country) {
      errors.country = "Country is required";
    }

    if (!formData.state) {
      errors.state = "State is required";
    }

    if (!formData.district) {
      errors.district = "District / City is required";
    }

    if (cleanedPincode && !/^\d{6}$/.test(cleanedPincode)) {
      errors.pincode = "Please enter a valid 6-digit pincode";
    }

    if (!formData.productInterest) {
      errors.productInterest = "Please select product interest";
    }

    if (!formData.businessType) {
      errors.businessType = "Please select business type";
    }

    if (!formData.gstAvailable) {
      errors.gstAvailable = "Please select GST availability";
    }

    if (formData.gstAvailable === "Yes") {
      if (!cleanedGST) {
        errors.gstNumber = "GST number is required";
      } else if (!/^[0-9A-Z]{15}$/.test(cleanedGST.toUpperCase())) {
        errors.gstNumber = "Please enter a valid 15-character GST number";
      }
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setSubmitting(true);

    try {
      // TODO: Replace with actual API / Google Sheet / CRM webhook
      setTimeout(() => {
        console.log("Form submitted:", formData);
        setSubmitting(false);
        setSubmitSuccess(true);

        setTimeout(() => {
          resetForm();
          setSubmitSuccess(false);
        }, 3000);
      }, 1500);
    } catch (error) {
      console.error("Submission failed:", error);
      setSubmitting(false);
    }
  };

  const availableStates = getStatesForCountry(formData.country);
  const availableDistricts = getDistrictsForState(formData.country, formData.state);

  if (submitSuccess) {
    return (
      <div className="mx-auto max-w-2xl py-12 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-600">
          <CheckCircle className="h-10 w-10 text-white" />
        </div>
        <h2 className="mb-4 text-3xl font-bold text-slate-900">
          Application Submitted Successfully
        </h2>
        <p className="text-base leading-7 text-slate-600">
          Thank you for your interest. Our team will review your inquiry and
          contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-5xl ">
      <div className="rounded-3xl border border-slate-200 p-6 shadow-sm md:p-10  bg-[#272861]">
        <h3 className="mb-8 text-center text-2xl font-bold text-white md:text-3xl">
          Franchise / Distributor Inquiry Form
        </h3>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <InputField
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            error={formErrors.fullName}
            required
            placeholder="Enter your full name"
          />

          <InputField
            label="Contact Number"
            name="contactNumber"
            type="tel"
            value={formData.contactNumber}
            onChange={handleInputChange}
            error={formErrors.contactNumber}
            required
            placeholder="Enter 10-digit mobile number"
          />

          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            error={formErrors.email}
            required
            placeholder="name@example.com"
          />

          <SelectField
            label="Country"
            name="country"
            value={formData.country}
            onChange={handleCountryChange}
            options={countries.map((c) => c.name)}
            error={formErrors.country}
            required
            placeholder="Select country"
          />

          <SelectField
            label="State / Province"
            name="state"
            value={formData.state}
            onChange={handleStateChange}
            options={availableStates}
            error={formErrors.state}
            required
            placeholder="Select state"
          />

          <SelectField
            label="District / City"
            name="district"
            value={formData.district}
            onChange={handleInputChange}
            options={availableDistricts}
            error={formErrors.district}
            required
            placeholder="Select district / city"
          />

          <InputField
            label="Village / Locality"
            name="villageName"
            value={formData.villageName}
            onChange={handleInputChange}
            error={formErrors.villageName}
            placeholder="Enter village, town, or locality"
          />

          <InputField
            label="Pincode"
            name="pincode"
            value={formData.pincode}
            onChange={handleInputChange}
            error={formErrors.pincode}
            placeholder="Enter 6-digit pincode"
          />

          <SelectField
            label="Product Interested In"
            name="productInterest"
            value={formData.productInterest}
            onChange={handleInputChange}
            options={productCategories}
            error={formErrors.productInterest}
            required
            placeholder="Select product category"
          />

          <SelectField
            label="Business Type"
            name="businessType"
            value={formData.businessType}
            onChange={handleInputChange}
            options={businessTypes}
            error={formErrors.businessType}
            required
            placeholder="Select business type"
          />

          <SelectField
            label="GST Available?"
            name="gstAvailable"
            value={formData.gstAvailable}
            onChange={handleInputChange}
            options={["Yes", "No"]}
            error={formErrors.gstAvailable}
            required
            placeholder="Select option"
          />

          {formData.gstAvailable === "Yes" ? (
            <InputField
              label="GST Number"
              name="gstNumber"
              value={formData.gstNumber}
              onChange={(e) =>
                updateFormField("gstNumber", e.target.value.toUpperCase())
              }
              error={formErrors.gstNumber}
              required
              placeholder="Enter GST number"
            />
          ) : (
            <div className="hidden md:block"></div>
          )}
        </div>

        <div className="mt-5">
          <TextAreaField
            label="Message / Additional Requirements"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            error={formErrors.message}
            placeholder="Tell us about your location, expected business volume, preferred products, or any specific requirements..."
            rows={5}
          />
        </div>

        <div className="mt-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader className="h-5 w-5 animate-spin" />
                Submitting Application...
              </>
            ) : (
              "Submit Application"
            )}
          </button>
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">
          By submitting this form, you agree to our terms and business inquiry
          policy.
        </p>
      </div>
    </form>
  );
};

export default InquiryForm;