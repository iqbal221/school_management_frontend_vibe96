

// "use client";

// import { useRouter } from "next/navigation";
// import React, {
//   ChangeEvent,
//   FormEvent,
//   ReactNode,
//   useEffect,
//   useRef,
//   useState,
// } from "react";
// import { toast } from "react-toastify";
// import {
//   ArrowLeft,
//   BriefcaseBusiness,
//   CalendarDays,
//   Church,
//   Droplets,
//   Eye,
//   EyeOff,
//   ImagePlus,
//   Loader2,
//   Lock,
//   Mail,
//   MapPin,
//   Phone,
//   PhoneCall,
//   Save,
//   ShieldCheck,
//   Upload,
//   User,
//   VenusAndMars,
//   X,
// } from "lucide-react";

// import { useAddUserWithFormDataMutation } from "@/redux/api/userApi";

// interface FormSelectData {
//   gender: string;
//   religious: string;
//   dateOfBirth: string;
//   bloodGroup: string;
// }

// const inputBase =
//   "block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 disabled:bg-slate-100";
// const withIcon = "pl-10";

// interface FieldProps {
//   label: string;
//   required?: boolean;
//   icon?: ReactNode;
//   className?: string;
//   children: ReactNode;
// }

// const Field = ({ label, required, icon, className = "", children }: FieldProps) => (
//   <div className={className}>
//     <label className="mb-1.5 block text-sm font-medium text-slate-700">
//       {label}
//       {required && <span className="ml-0.5 text-rose-500">*</span>}
//     </label>
//     <div className="relative">
//       {icon && (
//         <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
//           {icon}
//         </span>
//       )}
//       {children}
//     </div>
//   </div>
// );

// const SectionCard = ({
//   title,
//   description,
//   icon,
//   children,
// }: {
//   title: string;
//   description: string;
//   icon: ReactNode;
//   children: ReactNode;
// }) => (
//   <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
//     <header className="flex items-start gap-3.5 border-b border-slate-100 px-6 py-5">
//       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
//         {icon}
//       </div>
//       <div>
//         <h2 className="text-base font-semibold text-slate-800">{title}</h2>
//         <p className="mt-0.5 text-sm text-slate-500">{description}</p>
//       </div>
//     </header>
//     <div className="p-6">{children}</div>
//   </section>
// );

// const AddNewuserPage = () => {
//   const router = useRouter();
//   const fileInputRef = useRef<HTMLInputElement | null>(null);

//   const [formSelectData, setFormSelectData] = useState<FormSelectData>({
//     gender: "",
//     religious: "",
//     dateOfBirth: "",
//     bloodGroup: "",
//   });
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [previewUrl, setPreviewUrl] = useState<string | null>(null);
//   const [showPassword, setShowPassword] = useState(false);

//   const [addUserWithFormData, { isLoading }] = useAddUserWithFormDataMutation();

//   const handleSelectChange = (
//     e: ChangeEvent<HTMLSelectElement | HTMLInputElement>,
//   ) => {
//     const { name, value } = e.target;
//     setFormSelectData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       toast.error("Please select a valid image file.");
//       e.target.value = "";
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       toast.error("Image size must be less than 5MB.");
//       e.target.value = "";
//       return;
//     }

//     if (previewUrl) URL.revokeObjectURL(previewUrl);

//     setSelectedFile(file);
//     setPreviewUrl(URL.createObjectURL(file));
//   };

//   const handleRemoveImage = () => {
//     if (previewUrl) URL.revokeObjectURL(previewUrl);
//     setSelectedFile(null);
//     setPreviewUrl(null);
//     if (fileInputRef.current) fileInputRef.current.value = "";
//   };

//   useEffect(() => {
//     return () => {
//       if (previewUrl) URL.revokeObjectURL(previewUrl);
//     };
//   }, [previewUrl]);

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const form = e.currentTarget;
//     const getInputValue = (name: string) =>
//       (
//         form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement
//       )?.value.trim();

//     const name = getInputValue("name");
//     const userId = getInputValue("userId");
//     const role = getInputValue("role");
//     const password = getInputValue("password");
//     const designation = getInputValue("designation");
//     const email = getInputValue("email");
//     const contactNo = getInputValue("contactNo");
//     const emergencyContactNo = getInputValue("emergencyContactNo");
//     const address = getInputValue("address");

//     if (!name) return toast.error("Please enter full name.");
//     if (!designation) return toast.error("Please enter designation.");
//     if (!userId) return toast.error("Please enter user ID.");
//     if (!role) return toast.error("Please enter role.");
//     if (!password) return toast.error("Please enter password.");
//     if (password.length < 6)
//       return toast.error("Password must contain at least 6 characters.");
//     if (!email) return toast.error("Please enter email.");
//     if (!contactNo) return toast.error("Please enter contact number.");
//     if (!emergencyContactNo)
//       return toast.error("Please enter emergency contact number.");
//     if (!formSelectData.gender) return toast.error("Please select gender.");
//     if (!formSelectData.religious) return toast.error("Please select religion.");
//     if (!formSelectData.bloodGroup)
//       return toast.error("Please select blood group.");
//     if (!formSelectData.dateOfBirth)
//       return toast.error("Please select date of birth.");
//     if (!address) return toast.error("Please enter address.");
//     if (!selectedFile) return toast.error("Please select an user image.");

//     const userObject = {
//       name,
//       userId,
//       role,
//       password,
//       designation,
//       email,
//       contactNo,
//       emergencyContactNo,
//       address,
//       gender: formSelectData.gender,
//       religious: formSelectData.religious,
//       dateOfBirth: formSelectData.dateOfBirth,
//       bloodGroup: formSelectData.bloodGroup,
//     };

//     const uploadData = new FormData();
//     uploadData.append("file", selectedFile);
//     uploadData.append("data", JSON.stringify(userObject));

//     try {
//       const res = await addUserWithFormData(uploadData).unwrap();

//       if (res?.id) {
//         toast.success("user created successfully!");
//         router.push("/user/userInformation");
//       } else {
//         toast.error("user creation failed.");
//       }
//     } catch (error: any) {
//       console.error("user creation error:", error);
//       toast.error(
//         error?.data?.message ||
//           error?.message ||
//           "user creation failed. Please try again.",
//       );
//     }
//   };

//   return (
//     <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <form onSubmit={handleSubmit} className="mx-auto max-w-6xl">
//         {/* HEADER */}
//         <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex items-center gap-4">
//             <button
//               type="button"
//               onClick={() => router.back()}
//               disabled={isLoading}
//               aria-label="Go back"
//               className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50">
//               <ArrowLeft size={18} />
//             </button>
//             <div>
//               <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
//                 Add New user
//               </h1>
//               <p className="mt-0.5 text-sm text-slate-500">
//                 Create an useristrator account with login access.
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               onClick={() => router.back()}
//               disabled={isLoading}
//               className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50">
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={isLoading}
//               className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
//               {isLoading ? (
//                 <>
//                   <Loader2 size={16} className="animate-spin" />
//                   Creating...
//                 </>
//               ) : (
//                 <>
//                   <Save size={16} />
//                   Create user
//                 </>
//               )}
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
//           {/* LEFT: FORM SECTIONS */}
//           <div className="space-y-6 lg:col-span-2">
//             <SectionCard
//               title="Account Access"
//               description="Login credentials for the useristrator."
//               icon={<Lock size={18} />}>
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <Field label="User ID" required>
//                   <input
//                     type="text"
//                     name="userId"
//                     placeholder="Unique user ID"
//                     className={inputBase}
//                   />
//                 </Field>

//                 <Field label="Role" required>
//                   <input
//                     type="text"
//                     name="role"
//                     placeholder="e.g. user"
//                     className={inputBase}
//                   />
//                 </Field>

//                 <Field label="Password" required className="sm:col-span-2">
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     name="password"
//                     placeholder="At least 6 characters"
//                     className={`${inputBase} pr-11`}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword((prev) => !prev)}
//                     aria-label={showPassword ? "Hide password" : "Show password"}
//                     className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
//                     {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
//                   </button>
//                 </Field>
//               </div>
//             </SectionCard>

//             <SectionCard
//               title="Personal & Contact"
//               description="Identity, contact details and address."
//               icon={<User size={18} />}>
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <Field label="Full Name" required icon={<User size={16} />}>
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Enter full name"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field
//                   label="Designation"
//                   required
//                   icon={<BriefcaseBusiness size={16} />}>
//                   <input
//                     type="text"
//                     name="designation"
//                     placeholder="e.g. Head Teacher"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field label="Email" required icon={<Mail size={16} />}>
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="user@example.com"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field label="Contact Number" required icon={<Phone size={16} />}>
//                   <input
//                     type="tel"
//                     name="contactNo"
//                     placeholder="Phone number"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field
//                   label="Emergency Contact"
//                   required
//                   icon={<PhoneCall size={16} />}>
//                   <input
//                     type="tel"
//                     name="emergencyContactNo"
//                     placeholder="Emergency phone number"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field
//                   label="Date of Birth"
//                   required
//                   icon={<CalendarDays size={16} />}>
//                   <input
//                     type="date"
//                     name="dateOfBirth"
//                     value={formSelectData.dateOfBirth}
//                     onChange={handleSelectChange}
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field label="Gender" required icon={<VenusAndMars size={16} />}>
//                   <select
//                     name="gender"
//                     value={formSelectData.gender}
//                     onChange={handleSelectChange}
//                     className={`${inputBase} ${withIcon}`}>
//                     <option value="">Select gender</option>
//                     <option value="male">Male</option>
//                     <option value="female">Female</option>
//                   </select>
//                 </Field>

//                 <Field label="Blood Group" required icon={<Droplets size={16} />}>
//                   <select
//                     name="bloodGroup"
//                     value={formSelectData.bloodGroup}
//                     onChange={handleSelectChange}
//                     className={`${inputBase} ${withIcon}`}>
//                     <option value="">Select blood group</option>
//                     {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
//                       (group) => (
//                         <option key={group} value={group}>
//                           {group}
//                         </option>
//                       ),
//                     )}
//                   </select>
//                 </Field>

//                 <Field label="Religion" required icon={<Church size={16} />}>
//                   <select
//                     name="religious"
//                     value={formSelectData.religious}
//                     onChange={handleSelectChange}
//                     className={`${inputBase} ${withIcon}`}>
//                     <option value="">Select religion</option>
//                     <option value="islam">Islam</option>
//                     <option value="hindu">Hindu</option>
//                     <option value="buddist">Buddhist</option>
//                   </select>
//                 </Field>

//                 <Field label="Address" required className="sm:col-span-2">
//                   <div className="relative">
//                     <span className="pointer-events-none absolute left-3.5 top-3 text-slate-400">
//                       <MapPin size={16} />
//                     </span>
//                     <textarea
//                       name="address"
//                       rows={3}
//                       placeholder="Full address"
//                       className={`${inputBase} ${withIcon} resize-none`}
//                     />
//                   </div>
//                 </Field>
//               </div>
//             </SectionCard>
//           </div>

//           {/* RIGHT: PROFILE PHOTO */}
//           <div className="lg:col-span-1">
//             <section className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//               <h2 className="text-base font-semibold text-slate-800">
//                 Profile Photo
//               </h2>
//               <p className="mt-0.5 text-sm text-slate-500">
//                 Required. PNG or JPG, up to 5MB.
//               </p>

//               <div className="mt-5 flex flex-col items-center gap-4">
//                 <div className="relative flex aspect-square w-full max-w-[220px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
//                   {previewUrl ? (
//                     <img
//                       src={previewUrl}
//                       alt="user preview"
//                       className="h-auto w-full object-cover"
//                     />
//                   ) : (
//                     <div className="flex flex-col items-center gap-2 text-slate-400">
//                       <ImagePlus size={28} />
//                       <span className="text-xs">No image selected</span>
//                     </div>
//                   )}
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => fileInputRef.current?.click()}
//                   className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700">
//                   <Upload size={16} />
//                   {selectedFile ? "Replace image" : "Upload image"}
//                 </button>

//                 <input
//                   ref={fileInputRef}
//                   id="user-image"
//                   type="file"
//                   name="file"
//                   accept="image/png,image/jpeg,image/jpg"
//                   onChange={handleFileChange}
//                   className="hidden"
//                 />

//                 {selectedFile && (
//                   <div className="flex w-full items-center justify-between gap-3 rounded-lg bg-slate-50 px-3.5 py-2.5">
//                     <p className="truncate text-sm text-slate-600">
//                       {selectedFile.name}
//                     </p>
//                     <button
//                       type="button"
//                       onClick={handleRemoveImage}
//                       aria-label="Remove image"
//                       className="rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-rose-600">
//                       <X size={16} />
//                     </button>
//                   </div>
//                 )}
//               </div>

//               <div className="mt-6 flex items-start gap-2.5 border-t border-slate-100 pt-5 text-xs text-slate-500">
//                 <ShieldCheck size={14} className="mt-0.5 shrink-0 text-slate-400" />
//                 Login details are stored securely and can be changed later.
//               </div>
//             </section>
//           </div>
//         </div>
//       </form>
//     </main>
//   );
// };

// export default AddNewuserPage;

"use client";

import { useRouter } from "next/navigation";
import React, {
  ChangeEvent,
  FormEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  Church,
  Droplets,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  Save,
  ShieldCheck,
  Upload,
  User,
  VenusAndMars,
  X,
} from "lucide-react";

import { useAddUserWithFormDataMutation } from "@/redux/api/userApi";
import { useLocale } from "@/components/common/locale-provider";

interface FormSelectData {
  gender: string;
  religious: string;
  dateOfBirth: string;
  bloodGroup: string;
}

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const inputBase =
  "block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 disabled:bg-slate-100";
const withIcon = "pl-10";

interface FieldProps {
  label: string;
  required?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

const Field = ({ label, required, icon, className = "", children }: FieldProps) => (
  <div className={className}>
    <label className="mb-1.5 block text-sm font-medium text-slate-700">
      {label}
      {required && <span className="ml-0.5 text-rose-500">*</span>}
    </label>
    <div className="relative">
      {icon && (
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
          {icon}
        </span>
      )}
      {children}
    </div>
  </div>
);

const SectionCard = ({
  title,
  description,
  icon,
  children,
}: {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
}) => (
  <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
    <header className="flex items-start gap-3.5 border-b border-slate-100 px-6 py-5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        {icon}
      </div>
      <div>
        <h2 className="text-base font-semibold text-slate-800">{title}</h2>
        <p className="mt-0.5 text-sm text-slate-500">{description}</p>
      </div>
    </header>
    <div className="p-6">{children}</div>
  </section>
);

const AddNewUserPage = () => {
  const { t } = useLocale();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [formSelectData, setFormSelectData] = useState<FormSelectData>({
    gender: "",
    religious: "",
    dateOfBirth: "",
    bloodGroup: "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const [addUserWithFormData, { isLoading }] = useAddUserWithFormDataMutation();

  const handleSelectChange = (
    e: ChangeEvent<HTMLSelectElement | HTMLInputElement>,
  ) => {
    const { name, value } = e.target;
    setFormSelectData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error(t("userForm.errorInvalidImage"));
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      toast.error(t("userForm.errorImageSize"));
      e.target.value = "";
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const getInputValue = (name: string) =>
      (
        form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement
      )?.value.trim();

    const name = getInputValue("name");
    const userId = getInputValue("userId");
    const role = getInputValue("role");
    const password = getInputValue("password");
    const designation = getInputValue("designation");
    const email = getInputValue("email");
    const contactNo = getInputValue("contactNo");
    const emergencyContactNo = getInputValue("emergencyContactNo");
    const address = getInputValue("address");

    // Each check shows one message and stops the submit.
    const fail = (key: string) => {
      toast.error(t(key));
      return;
    };

    if (!name) return fail("userForm.errorFullName");
    if (!designation) return fail("userForm.errorDesignation");
    if (!userId) return fail("userForm.errorUserId");
    if (!role) return fail("userForm.errorRole");
    if (!password) return fail("userForm.errorPassword");
    if (password.length < 6) return fail("userForm.errorPasswordLength");
    if (!email) return fail("userForm.errorEmail");
    if (!contactNo) return fail("userForm.errorContact");
    if (!emergencyContactNo) return fail("userForm.errorEmergencyContact");
    if (!formSelectData.gender) return fail("userForm.errorGender");
    if (!formSelectData.religious) return fail("userForm.errorReligion");
    if (!formSelectData.bloodGroup) return fail("userForm.errorBloodGroup");
    if (!formSelectData.dateOfBirth) return fail("userForm.errorDateOfBirth");
    if (!address) return fail("userForm.errorAddress");
    if (!selectedFile) return fail("userForm.errorImageRequired");

    const userObject = {
      name,
      userId,
      role,
      password,
      designation,
      email,
      contactNo,
      emergencyContactNo,
      address,
      gender: formSelectData.gender,
      religious: formSelectData.religious,
      dateOfBirth: formSelectData.dateOfBirth,
      bloodGroup: formSelectData.bloodGroup,
    };

    const uploadData = new FormData();
    uploadData.append("file", selectedFile);
    uploadData.append("data", JSON.stringify(userObject));

    try {
      const res = await addUserWithFormData(uploadData).unwrap();

      if (res?.id) {
        toast.success(t("userForm.successCreated"));
        router.push("/user/userInformation");
      } else {
        toast.error(t("userForm.errorCreateFailed"));
      }
    } catch (error: any) {
      console.error("User creation error:", error);
      toast.error(
        error?.data?.message ||
          error?.message ||
          t("userForm.errorCreateRetry"),
      );
    }
  };

  return (
    <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <form onSubmit={handleSubmit} className="mx-auto max-w-6xl">
        {/* HEADER */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              disabled={isLoading}
              aria-label={t("userForm.goBack")}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                {t("userForm.title")}
              </h1>
              <p className="mt-0.5 text-sm text-slate-500">
                {t("userForm.subtitle")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              disabled={isLoading}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
            >
              {t("userForm.cancel")}
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  {t("userForm.creating")}
                </>
              ) : (
                <>
                  <Save size={16} />
                  {t("userForm.create")}
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* LEFT: FORM SECTIONS */}
          <div className="space-y-6 lg:col-span-2">
            <SectionCard
              title={t("userForm.accountAccess")}
              description={t("userForm.accountAccessDescription")}
              icon={<Lock size={18} />}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label={t("userForm.userId")} required>
                  <input
                    type="text"
                    name="userId"
                    placeholder={t("userForm.userIdPlaceholder")}
                    className={inputBase}
                  />
                </Field>

                <Field label={t("userForm.role")} required>
                  <input
                    type="text"
                    name="role"
                    placeholder={t("userForm.rolePlaceholder")}
                    className={inputBase}
                  />
                </Field>

                <Field label={t("userForm.password")} required className="sm:col-span-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder={t("userForm.passwordPlaceholder")}
                    className={`${inputBase} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? t("userForm.hidePassword")
                        : t("userForm.showPassword")
                    }
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </Field>
              </div>
            </SectionCard>

            <SectionCard
              title={t("userForm.personalContact")}
              description={t("userForm.personalContactDescription")}
              icon={<User size={18} />}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label={t("userForm.fullName")} required icon={<User size={16} />}>
                  <input
                    type="text"
                    name="name"
                    placeholder={t("userForm.fullNamePlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("userForm.designation")}
                  required
                  icon={<BriefcaseBusiness size={16} />}
                >
                  <input
                    type="text"
                    name="designation"
                    placeholder={t("userForm.designationPlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field label={t("userForm.email")} required icon={<Mail size={16} />}>
                  <input
                    type="email"
                    name="email"
                    placeholder={t("userForm.emailPlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("userForm.contactNumber")}
                  required
                  icon={<Phone size={16} />}
                >
                  <input
                    type="tel"
                    name="contactNo"
                    placeholder={t("userForm.contactNumberPlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("userForm.emergencyContact")}
                  required
                  icon={<PhoneCall size={16} />}
                >
                  <input
                    type="tel"
                    name="emergencyContactNo"
                    placeholder={t("userForm.emergencyContactPlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("userForm.dateOfBirth")}
                  required
                  icon={<CalendarDays size={16} />}
                >
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formSelectData.dateOfBirth}
                    onChange={handleSelectChange}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("userForm.gender")}
                  required
                  icon={<VenusAndMars size={16} />}
                >
                  <select
                    name="gender"
                    value={formSelectData.gender}
                    onChange={handleSelectChange}
                    className={`${inputBase} ${withIcon}`}
                  >
                    <option value="">{t("userForm.selectGender")}</option>
                    <option value="male">{t("userForm.male")}</option>
                    <option value="female">{t("userForm.female")}</option>
                  </select>
                </Field>

                <Field
                  label={t("userForm.bloodGroup")}
                  required
                  icon={<Droplets size={16} />}
                >
                  <select
                    name="bloodGroup"
                    value={formSelectData.bloodGroup}
                    onChange={handleSelectChange}
                    className={`${inputBase} ${withIcon}`}
                  >
                    <option value="">{t("userForm.selectBloodGroup")}</option>
                    {BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label={t("userForm.religion")} required icon={<Church size={16} />}>
                  <select
                    name="religious"
                    value={formSelectData.religious}
                    onChange={handleSelectChange}
                    className={`${inputBase} ${withIcon}`}
                  >
                    <option value="">{t("userForm.selectReligion")}</option>
                    {/* Stored values stay as they were; only labels are translated. */}
                    <option value="islam">{t("userForm.islam")}</option>
                    <option value="hindu">{t("userForm.hindu")}</option>
                    <option value="buddist">{t("userForm.buddhist")}</option>
                  </select>
                </Field>

                <Field label={t("userForm.address")} required className="sm:col-span-2">
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3.5 top-3 text-slate-400">
                      <MapPin size={16} />
                    </span>
                    <textarea
                      name="address"
                      rows={3}
                      placeholder={t("userForm.addressPlaceholder")}
                      className={`${inputBase} ${withIcon} resize-none`}
                    />
                  </div>
                </Field>
              </div>
            </SectionCard>
          </div>

          {/* RIGHT: PROFILE PHOTO */}
          <div className="lg:col-span-1">
            <section className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-800">
                {t("userForm.profilePhoto")}
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                {t("userForm.profilePhotoHint")}
              </p>

              <div className="mt-5 flex flex-col items-center gap-4">
                <div className="relative flex aspect-square w-full max-w-[220px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt={t("userForm.previewAlt")}
                      className="h-auto w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <ImagePlus size={28} />
                      <span className="text-xs">{t("userForm.noImage")}</span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700"
                >
                  <Upload size={16} />
                  {selectedFile
                    ? t("userForm.replaceImage")
                    : t("userForm.uploadImage")}
                </button>

                <input
                  ref={fileInputRef}
                  id="user-image"
                  type="file"
                  name="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {selectedFile && (
                  <div className="flex w-full items-center justify-between gap-3 rounded-lg bg-slate-50 px-3.5 py-2.5">
                    <p className="truncate text-sm text-slate-600">
                      {selectedFile.name}
                    </p>
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      aria-label={t("userForm.removeImage")}
                      className="rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-rose-600"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-start gap-2.5 border-t border-slate-100 pt-5 text-xs text-slate-500">
                <ShieldCheck size={14} className="mt-0.5 shrink-0 text-slate-400" />
                {t("userForm.secureNote")}
              </div>
            </section>
          </div>
        </div>
      </form>
    </main>
  );
};

export default AddNewUserPage;
