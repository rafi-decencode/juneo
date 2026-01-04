import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Upload, Check, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../config/emailjs';

const Registration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Details
    class: '',
    firstName: '',
    middleName: '',
    lastName: '',
    gender: '',
    dateOfBirth: '',
    mobileNumber: '',
    email: '',
    category: '',
    religion: '',
    caste: '',
    bloodGroup: '',
    height: '',
    weight: '',
    measurementDate: '',
    studentPhoto: null,
    
    // Parent Details
    fatherName: '',
    fatherPhone: '',
    fatherOccupation: '',
    fatherPhoto: null,
    motherName: '',
    motherPhone: '',
    motherOccupation: '',
    motherPhoto: null,
    
    // Guardian Details
    guardianType: '',
    guardianName: '',
    guardianRelation: '',
    guardianEmail: '',
    guardianPhone: '',
    guardianOccupation: '',
    guardianAddress: '',
    guardianPhoto: null,
    
    // Address Details
    address: '',
    city: '',
    state: '',
    pincode: '',
    country: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = (fieldName, file) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: file
    }));
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Initialize EmailJS (only needed once)
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    
    // Format the registration data for email
    const formatRegistrationData = () => {
      const currentDate = new Date().toLocaleString();
      
      return `
        STUDENT REGISTRATION DETAILS
        ============================
        
        Registration Date: ${currentDate}
        
        BASIC DETAILS:
        --------------
        Class: ${formData.class || 'Not specified'}
        Name: ${formData.firstName} ${formData.middleName} ${formData.lastName}
        Gender: ${formData.gender || 'Not specified'}
        Date of Birth: ${formData.dateOfBirth || 'Not specified'}
        Mobile: ${formData.mobileNumber || 'Not specified'}
        Email: ${formData.email || 'Not specified'}
        Category: ${formData.category || 'Not specified'}
        Religion: ${formData.religion || 'Not specified'}
        Caste: ${formData.caste || 'Not specified'}
        Blood Group: ${formData.bloodGroup || 'Not specified'}
        Height: ${formData.height || 'Not specified'}
        Weight: ${formData.weight || 'Not specified'}
        Measurement Date: ${formData.measurementDate || 'Not specified'}
        
        PARENT DETAILS:
        ---------------
        Father's Name: ${formData.fatherName || 'Not specified'}
        Father's Phone: ${formData.fatherPhone || 'Not specified'}
        Father's Occupation: ${formData.fatherOccupation || 'Not specified'}
        
        Mother's Name: ${formData.motherName || 'Not specified'}
        Mother's Phone: ${formData.motherPhone || 'Not specified'}
        Mother's Occupation: ${formData.motherOccupation || 'Not specified'}
        
        GUARDIAN DETAILS:
        -----------------
        Guardian Type: ${formData.guardianType || 'Not specified'}
        Guardian Name: ${formData.guardianName || 'Not specified'}
        Guardian Relation: ${formData.guardianRelation || 'Not specified'}
        Guardian Email: ${formData.guardianEmail || 'Not specified'}
        Guardian Phone: ${formData.guardianPhone || 'Not specified'}
        Guardian Occupation: ${formData.guardianOccupation || 'Not specified'}
        Guardian Address: ${formData.guardianAddress || 'Not specified'}
        
        ADDRESS DETAILS:
        ----------------
        Address: ${formData.address || 'Not specified'}
        City: ${formData.city || 'Not specified'}
        State: ${formData.state || 'Not specified'}
        Pincode: ${formData.pincode || 'Not specified'}
        Country: ${formData.country || 'Not specified'}
        
        ============================
        Note: Photo uploads are not included in email. Please request separately if needed.
      `;
    };

    // Prepare email parameters
    const emailParams = {
      to_email: 'rafi@decencode.com',
      from_name: `${formData.firstName} ${formData.lastName}`,
      from_email: formData.email,
      student_name: `${formData.firstName} ${formData.middleName} ${formData.lastName}`.trim(),
      class: formData.class,
      phone: formData.mobileNumber,
      guardian_name: formData.guardianName,
      guardian_phone: formData.guardianPhone,
      address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}, ${formData.country}`,
      registration_date: new Date().toLocaleDateString(),
      all_details: formatRegistrationData(),
      reply_to: formData.email
    };

    try {
      // Check if EmailJS is configured
      if (EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID' || 
          EMAILJS_CONFIG.TEMPLATE_ID === 'YOUR_TEMPLATE_ID' || 
          EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        
        // If EmailJS is not configured, show instructions
        console.log('Registration Data to be sent:', emailParams);
        alert(`EmailJS is not configured yet. 
        
To enable email sending:
1. Sign up at https://www.emailjs.com/
2. Create an email service
3. Create an email template
4. Update src/config/emailjs.ts with your IDs

For now, the registration data has been logged to console.
Email would be sent to: rafi@decencode.com`);
        
        // Still reset form as if it was successful
        setFormData({
          class: '',
          firstName: '',
          middleName: '',
          lastName: '',
          gender: '',
          dateOfBirth: '',
          mobileNumber: '',
          email: '',
          category: '',
          religion: '',
          caste: '',
          bloodGroup: '',
          height: '',
          weight: '',
          measurementDate: '',
          studentPhoto: null,
          fatherName: '',
          fatherPhone: '',
          fatherOccupation: '',
          fatherPhoto: null,
          motherName: '',
          motherPhone: '',
          motherOccupation: '',
          motherPhoto: null,
          guardianType: '',
          guardianName: '',
          guardianRelation: '',
          guardianEmail: '',
          guardianPhone: '',
          guardianOccupation: '',
          guardianAddress: '',
          guardianPhoto: null,
          address: '',
          city: '',
          state: '',
          pincode: '',
          country: ''
        });
        setCurrentStep(1);
        return;
      }

      // Send email using EmailJS
      const response = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        emailParams
      );

      console.log('Email sent successfully:', response);
      alert('Registration submitted successfully! We have sent your details to rafi@decencode.com and will contact you soon.');
      
      // Reset form
      setFormData({
        class: '',
        firstName: '',
        middleName: '',
        lastName: '',
        gender: '',
        dateOfBirth: '',
        mobileNumber: '',
        email: '',
        category: '',
        religion: '',
        caste: '',
        bloodGroup: '',
        height: '',
        weight: '',
        measurementDate: '',
        studentPhoto: null,
        fatherName: '',
        fatherPhone: '',
        fatherOccupation: '',
        fatherPhoto: null,
        motherName: '',
        motherPhone: '',
        motherOccupation: '',
        motherPhoto: null,
        guardianType: '',
        guardianName: '',
        guardianRelation: '',
        guardianEmail: '',
        guardianPhone: '',
        guardianOccupation: '',
        guardianAddress: '',
        guardianPhoto: null,
        address: '',
        city: '',
        state: '',
        pincode: '',
        country: ''
      });
      setCurrentStep(1);
    } catch (error) {
      console.error('Email sending error:', error);
      alert(`There was an error submitting your registration. Please try again or contact us directly at rafi@decencode.com.
      
Error details: ${error.message || 'Unknown error'}`);
    }
  };

  const FileUploadField = ({ label, fieldName, accept = "image/*" }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-red-400 transition-colors">
        <input
          type="file"
          accept={accept}
          onChange={(e) => handleFileUpload(fieldName, e.target.files[0])}
          className="hidden"
          id={fieldName}
        />
        <label htmlFor={fieldName} className="cursor-pointer">
          <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
          <p className="text-sm text-gray-600">
            {formData[fieldName] ? formData[fieldName].name : 'Drag and drop a file here or click'}
          </p>
        </label>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Basic Details</h3>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Class *</label>
          <select
            name="class"
            value={formData.class}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            required
          >
            <option value="">Select</option>
            <option value="1">Class 1</option>
            <option value="2">Class 2</option>
            <option value="3">Class 3</option>
            <option value="4">Class 4</option>
            <option value="5">Class 5</option>
            <option value="6">Class 6</option>
            <option value="7">Class 7</option>
            <option value="8">Class 8</option>
            <option value="9">Class 9</option>
            <option value="10">Class 10</option>
            <option value="11">Class 11</option>
            <option value="12">Class 12</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Middle Name</label>
          <input
            type="text"
            name="middleName"
            value={formData.middleName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            required
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            required
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
          <input
            type="tel"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          >
            <option value="">Select</option>
            <option value="general">General</option>
            <option value="obc">OBC</option>
            <option value="sc">SC</option>
            <option value="st">ST</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Religion</label>
          <input
            type="text"
            name="religion"
            value={formData.religion}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Caste</label>
          <input
            type="text"
            name="caste"
            value={formData.caste}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Blood Group</label>
          <select
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          >
            <option value="">Select</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
          <input
            type="text"
            name="height"
            value={formData.height}
            onChange={handleInputChange}
            placeholder="e.g., 5'6&quot;"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Weight</label>
          <input
            type="text"
            name="weight"
            value={formData.weight}
            onChange={handleInputChange}
            placeholder="e.g., 65 kg"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Measurement Date</label>
          <input
            type="date"
            name="measurementDate"
            value={formData.measurementDate}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
      </div>

      <FileUploadField label="Student Photo" fieldName="studentPhoto" />
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Parent Details</h3>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-800">Father's Information</h4>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Father Name</label>
            <input
              type="text"
              name="fatherName"
              value={formData.fatherName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Father Phone</label>
            <input
              type="tel"
              name="fatherPhone"
              value={formData.fatherPhone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Father Occupation</label>
            <input
              type="text"
              name="fatherOccupation"
              value={formData.fatherOccupation}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
          
          <FileUploadField label="Father Photo" fieldName="fatherPhoto" />
        </div>
        
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-800">Mother's Information</h4>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Mother Name</label>
            <input
              type="text"
              name="motherName"
              value={formData.motherName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Mother Phone</label>
            <input
              type="tel"
              name="motherPhone"
              value={formData.motherPhone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Mother Occupation</label>
            <input
              type="text"
              name="motherOccupation"
              value={formData.motherOccupation}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
          
          <FileUploadField label="Mother Photo" fieldName="motherPhoto" />
        </div>
      </div>

      <div className="border-t pt-6">
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Guardian Details</h4>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">If Guardian Is *</label>
          <div className="flex space-x-4">
            {['Father', 'Mother', 'Other'].map((option) => (
              <label key={option} className="flex items-center">
                <input
                  type="radio"
                  name="guardianType"
                  value={option.toLowerCase()}
                  checked={formData.guardianType === option.toLowerCase()}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Guardian Name *</label>
            <input
              type="text"
              name="guardianName"
              value={formData.guardianName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Guardian Relation *</label>
            <input
              type="text"
              name="guardianRelation"
              value={formData.guardianRelation}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              required
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Guardian Email</label>
            <input
              type="email"
              name="guardianEmail"
              value={formData.guardianEmail}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Guardian Phone</label>
            <input
              type="tel"
              name="guardianPhone"
              value={formData.guardianPhone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Guardian Occupation</label>
            <input
              type="text"
              name="guardianOccupation"
              value={formData.guardianOccupation}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
          
          <div>
            <FileUploadField label="Guardian Photo" fieldName="guardianPhoto" />
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Guardian Address</label>
          <textarea
            name="guardianAddress"
            value={formData.guardianAddress}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Student Address Details</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleInputChange}
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          required
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            required
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Pincode *</label>
          <input
            type="text"
            name="pincode"
            value={formData.pincode}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Country *</label>
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            required
          />
        </div>
      </div>

      {/* Summary */}
      <div className="bg-gray-50 rounded-lg p-6 mt-8">
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Registration Summary</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <strong>Student:</strong> {formData.firstName} {formData.lastName}
          </div>
          <div>
            <strong>Class:</strong> {formData.class}
          </div>
          <div>
            <strong>Email:</strong> {formData.email}
          </div>
          <div>
            <strong>Guardian:</strong> {formData.guardianName}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding hero-gradient">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">Student Registration</h1>
            <p className="text-xl lg:text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
              Join Juneo Life School and embark on a journey of holistic development 
              through our comprehensive educational programs and expert mentorship.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Registration Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Progress Bar */}
          <div className="bg-gray-50 px-8 py-6">
            <div className="flex items-center justify-between">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                    currentStep >= step 
                      ? 'bg-red-600 text-white' 
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {currentStep > step ? <Check className="w-5 h-5" /> : step}
                  </div>
                  {step < 3 && (
                    <div className={`w-20 h-1 mx-4 ${
                      currentStep > step ? 'bg-red-600' : 'bg-gray-300'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-600">
              <span>Basic Details</span>
              <span>Parent Details</span>
              <span>Address & Submit</span>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-8">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`flex items-center px-6 py-3 rounded-lg font-semibold ${
                  currentStep === 1
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gray-600 text-white hover:bg-gray-700'
                }`}
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Previous
              </button>

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700"
                >
                  Next
                  <ChevronRight className="w-5 h-5 ml-2" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex items-center px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
                >
                  Submit Registration
                  <Check className="w-5 h-5 ml-2" />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Contact Info */}
        <div className="mt-8 text-center text-gray-600">
          <p>For admission assistance, call between 10:00 am and 3:00 pm</p>
          <p className="mt-2">Email: <a href="mailto:rafi@decencode.com" className="text-red-600 hover:underline">rafi@decencode.com</a></p>
        </div>
      </div>
    </div>
  );
};

export default Registration;