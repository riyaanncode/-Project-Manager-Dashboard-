// src/components/ProjectFormModal.jsx

// import React from "react";
// import { Modal, Input, Button, Select } from "antd";
// import { Formik, Form, Field } from "formik";
// import * as Yup from "yup";

// const { Option } = Select;

// const validationSchema = Yup.object({
//   username: Yup.string().required("Username is required"),
//   gender: Yup.string().required("Gender is required"),
//   phone: Yup.string()
//     .matches(/^\d{10}$/, "Must be exactly 10 digits")
//     .required("Phone number is required"),
//   state: Yup.string().required("State is required"),
//   country: Yup.string().required("Country is required"),
// });

// const ProjectFormModal = ({ visible, onCancel }) => {
//   const handleSubmit = (values) => {
//     console.log("Form Submitted:", values);
//     onCancel(); // close modal on success (optional)
//   };

//   return (
//     <Modal
//       title="User Form"
//       visible={visible}
//       onCancel={onCancel}
//       footer={null}
//       centered
//     >
//       <Formik
//         initialValues={{
//           username: "",
//           gender: "",
//           phone: "",
//           state: "",
//           country: "",
//         }}
//         validationSchema={validationSchema}
//         onSubmit={handleSubmit}
//       >
//         {({ errors, touched, setFieldValue }) => (
//           <Form className="space-y-4">
//             <div>
//               <label>Username</label>
//               <Field name="username" as={Input} placeholder="Enter your name" />
//               {touched.username && errors.username && (
//                 <div className="text-red-500 text-sm">{errors.username}</div>
//               )}
//             </div>

//             <div>
//               <label>Gender</label>
//               <Select
//                 onChange={(value) => setFieldValue("gender", value)}
//                 placeholder="Select gender"
//                 className="w-full"
//               >
//                 <Option value="male">Male</Option>
//                 <Option value="female">Female</Option>
//                 <Option value="other">Other</Option>
//               </Select>
//               {touched.gender && errors.gender && (
//                 <div className="text-red-500 text-sm">{errors.gender}</div>
//               )}
//             </div>

//             <div>
//               <label>Phone Number</label>
//               <Field
//                 name="phone"
//                 as={Input}
//                 placeholder="Enter 10-digit phone"
//               />
//               {touched.phone && errors.phone && (
//                 <div className="text-red-500 text-sm">{errors.phone}</div>
//               )}
//             </div>

//             <div>
//               <label>State</label>
//               <Field name="state" as={Input} placeholder="Enter state" />
//               {touched.state && errors.state && (
//                 <div className="text-red-500 text-sm">{errors.state}</div>
//               )}
//             </div>

//             <div>
//               <label>Country</label>
//               <Field name="country" as={Input} placeholder="Enter country" />
//               {touched.country && errors.country && (
//                 <div className="text-red-500 text-sm">{errors.country}</div>
//               )}
//             </div>

//             <Button type="primary" htmlType="submit" className="w-full mt-4">
//               Submit
//             </Button>
//           </Form>
//         )}
//       </Formik>
//     </Modal>
//   );
// };

// export default ProjectFormModal;


import React from "react";
import { Modal, Input, Button, Select } from "antd";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useSetAtom } from "jotai";
import { projectListAtom } from "../store/projectAtom";

const { Option } = Select;

const validationSchema = Yup.object({
  username: Yup.string().required("Username is required"),
  gender: Yup.string().required("Gender is required"),
  phone: Yup.string()
    .matches(/^\d{10}$/, "Must be exactly 10 digits")
    .required("Phone number is required"),
  state: Yup.string().required("State is required"),
  country: Yup.string().required("Country is required"),
});

const ProjectFormModal = ({ visible, onCancel }) => {
  const setProjects = useSetAtom(projectListAtom);

  const handleSubmit = (values, { resetForm }) => {
    setProjects((prev) => [...prev, { ...values, key: Date.now() }]);
    resetForm();
    onCancel();
  };

  return (
    <Modal title="User Form" visible={visible} onCancel={onCancel} footer={null} centered>
      <Formik
        initialValues={{ username: "", gender: "", phone: "", state: "", country: "" }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched, setFieldValue }) => (
          <Form className="space-y-4">
            <div>
              <label>Username</label>
              <Field name="username" as={Input} placeholder="Enter your name" />
              {touched.username && errors.username && (
                <div className="text-red-500 text-sm">{errors.username}</div>
              )}
            </div>

            <div>
              <label>Gender</label>
              <Select onChange={(value) => setFieldValue("gender", value)} placeholder="Select gender" className="w-full">
                <Option value="male">Male</Option>
                <Option value="female">Female</Option>
                <Option value="other">Other</Option>
              </Select>
              {touched.gender && errors.gender && (
                <div className="text-red-500 text-sm">{errors.gender}</div>
              )}
            </div>

            <div>
              <label>Phone Number</label>
              <Field name="phone" as={Input} placeholder="Enter 10-digit phone" />
              {touched.phone && errors.phone && (
                <div className="text-red-500 text-sm">{errors.phone}</div>
              )}
            </div>

            <div>
              <label>State</label>
              <Field name="state" as={Input} placeholder="Enter state" />
              {touched.state && errors.state && (
                <div className="text-red-500 text-sm">{errors.state}</div>
              )}
            </div>

            <div>
              <label>Country</label>
              <Field name="country" as={Input} placeholder="Enter country" />
              {touched.country && errors.country && (
                <div className="text-red-500 text-sm">{errors.country}</div>
              )}
            </div>

            <Button type="primary" htmlType="submit" className="w-full mt-4">
              Submit
            </Button>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};

export default ProjectFormModal;

