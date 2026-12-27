
// "use client";

// import {Loader} from "@/components/Loader";
// import { useUpdateUserMutation, useUserQuery } from "@/redux/api/userApi";
// import { useRouter } from "next/navigation";
// import React, {
//   ChangeEvent,
//   FormEvent,
//   ReactNode,
//   use,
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
//   IdCard,
//   ImagePlus,
//   Loader2,
//   Lock,
//   Mail,
//   MapPin,
//   Phone,
//   PhoneCall,
//   Save,
//   ShieldCheck,
//   Trash2,
//   Upload,
//   User,
//   VenusAndMars,
// } from "lucide-react";


// type FormSelectData = {
//   gender: string;
//   dateOfBirth: string;
//   bloodGroup: string;
//   religious: string;
// };

// type PageProps = {
//   params: {
//     id: string;
//   };
// };

// const inputBase =
//   "block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 disabled:bg-slate-100";
// const withIcon = "pl-10";

// const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// /* =========================================================
//    SMALL COMPONENTS
// ========================================================= */

// const Field = ({
//   label,
//   required,
//   icon,
//   className = "",
//   children,
// }: {
//   label: string;
//   required?: boolean;
//   icon?: ReactNode;
//   className?: string;
//   children: ReactNode;
// }) => (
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

// /* =========================================================
//    PAGE
// ========================================================= */


// const UpdateAdminProfilePage = ({ params }: PageProps) => {
//   const { id } = params;

//   const router = useRouter();

//   const { data, isLoading, isError } = useUserQuery(id);
//   const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

//   const imageInputRef = useRef<HTMLInputElement>(null);
//   const previewUrlRef = useRef<string | null>(null);

//   const [showPassword, setShowPassword] = useState(false);
//   const [profileImage, setProfileImage] = useState<string>("");
//   const [selectedImage, setSelectedImage] = useState<File | null>(null);
//   const [formSelectData, setFormSelectData] = useState<FormSelectData>({
//     gender: "",
//     dateOfBirth: "",
//     bloodGroup: "",
//     religious: "",
//   });

//   /* ---------- Load user data ---------- */

//   useEffect(() => {
//     if (!data) return;

//     setFormSelectData({
//       gender: data?.gender || "",
//       dateOfBirth: data?.dateOfBirth
//         ? String(data.dateOfBirth).slice(0, 10)
//         : "",
//       bloodGroup: data?.bloodGroup || "",
//       religious: data?.religious || "",
//     });

//     const existingImage = data?.image || data?.profileImage || data?.photo;
//     setProfileImage(
//       Array.isArray(existingImage)
//         ? existingImage[0] || ""
//         : existingImage || "",
//     );
//   }, [data]);

//   /* ---------- Release preview URL on unmount ---------- */

//   useEffect(() => {
//     return () => {
//       if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
//     };
//   }, []);

//   const releasePreview = () => {
//     if (previewUrlRef.current) {
//       URL.revokeObjectURL(previewUrlRef.current);
//       previewUrlRef.current = null;
//     }
//   };

//   /* ---------- Handlers ---------- */

//   const handleSelectChange = (
//     e: ChangeEvent<HTMLSelectElement | HTMLInputElement>,
//   ) => {
//     const { name, value } = e.target;
//     setFormSelectData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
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

//     releasePreview();

//     const previewUrl = URL.createObjectURL(file);
//     previewUrlRef.current = previewUrl;

//     setSelectedImage(file);
//     setProfileImage(previewUrl);
//   };

//   const handleRemoveImage = () => {
//     releasePreview();
//     setSelectedImage(null);
//     setProfileImage("");
//     if (imageInputRef.current) imageInputRef.current.value = "";
//   };

//   const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const form = e.currentTarget;
//     const getValue = (name: string) =>
//       (
//         form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement
//       )?.value?.trim();

//     const userId = getValue("userId");
//     const role = getValue("role");
//     const password = getValue("password");
//     const name = getValue("name");
//     const designation = getValue("designation");
//     const contactNo = getValue("contactNo");
//     const emergencyContactNo = getValue("emergencyContactNo");
//     const email = getValue("email");
//     const address = getValue("address");

//     if (!name) return toast.error("Please enter full name.");
//     if (!userId) return toast.error("Please enter user ID.");
//     if (!role) return toast.error("Please enter role.");
//     if (!designation) return toast.error("Please enter designation.");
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

//     const updateData = {
//       userId,
//       role,
//       password,
//       name,
//       designation,
//       contactNo,
//       emergencyContactNo,
//       email,
//       address,
//       gender: formSelectData.gender,
//       dateOfBirth: formSelectData.dateOfBirth,
//       bloodGroup: formSelectData.bloodGroup,
//       religious: formSelectData.religious,
//     };

//     const formData = new FormData();
//     formData.append("data", JSON.stringify(updateData));
//     if (selectedImage) formData.append("file", selectedImage);

//     try {
//       const res = await updateUser({ id, data: formData }).unwrap();

//       if (res?.id) {
//         toast.success("Profile updated successfully.");
//         router.push("/profile/admin");
//       } else {
//         toast.error("Profile update failed.");
//       }
//     } catch (error: any) {
//       console.error("Profile update error:", error);
//       toast.error(
//         error?.data?.message ||
//           error?.message ||
//           "Profile update failed. Please try again.",
//       );
//     }
//   };

//   /* ---------- Loading / error ---------- */

//   if (isLoading) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center">
//         <Loader />
//       </div>
//     );
//   }

//   if (isError) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center px-4">
//         <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
//           <h2 className="text-base font-semibold text-slate-900">
//             Unable to load profile
//           </h2>
//           <p className="mt-1.5 text-sm text-slate-500">
//             The administrator could not be loaded. Go back and try again.
//           </p>
//           <button
//             type="button"
//             onClick={() => router.push("/profile/admin")}
//             className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
//           >
//             Back to profile
//           </button>
//         </div>
//       </div>
//     );
//   }

//   /* ---------- UI ---------- */

//   return (
//     <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <form onSubmit={handleUpdate} className="mx-auto max-w-6xl">
//         {/* HEADER */}
//         <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex items-center gap-4">
//             <button
//               type="button"
//               onClick={() => router.push("/profile/admin")}
//               disabled={isUpdating}
//               aria-label="Back to profile"
//               className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50"
//             >
//               <ArrowLeft size={18} />
//             </button>
//             <div>
//               <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
//                 Edit Admin
//               </h1>
//               <p className="mt-0.5 text-sm text-slate-500">
//                 Update account, contact and personal details.
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               onClick={() => router.push("/profile/admin")}
//               disabled={isUpdating}
//               className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={isUpdating}
//               className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {isUpdating ? (
//                 <>
//                   <Loader2 size={16} className="animate-spin" />
//                   Saving...
//                 </>
//               ) : (
//                 <>
//                   <Save size={16} />
//                   Save Changes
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
//               description="Login credentials and role."
//               icon={<Lock size={18} />}
//             >
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <Field label="User ID" required icon={<IdCard size={16} />}>
//                   <input
//                     type="text"
//                     name="userId"
//                     defaultValue={data?.userId || ""}
//                     placeholder="Unique user ID"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field label="Role" required icon={<ShieldCheck size={16} />}>
//                   <input
//                     type="text"
//                     name="role"
//                     defaultValue={data?.role || ""}
//                     placeholder="e.g. admin"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field
//                   label="Password"
//                   required
//                   className="sm:col-span-2"
//                   icon={<Lock size={16} />}
//                 >
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     name="password"
//                     defaultValue={data?.password || ""}
//                     placeholder="At least 6 characters"
//                     className={`${inputBase} ${withIcon} pr-11`}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword((prev) => !prev)}
//                     aria-label={showPassword ? "Hide password" : "Show password"}
//                     className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
//                   >
//                     {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
//                   </button>
//                 </Field>
//               </div>
//             </SectionCard>

//             <SectionCard
//               title="Personal & Contact"
//               description="Identity, contact details and address."
//               icon={<User size={18} />}
//             >
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <Field label="Full Name" required icon={<User size={16} />}>
//                   <input
//                     type="text"
//                     name="name"
//                     defaultValue={data?.name || ""}
//                     placeholder="Enter full name"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field
//                   label="Designation"
//                   required
//                   icon={<BriefcaseBusiness size={16} />}
//                 >
//                   <input
//                     type="text"
//                     name="designation"
//                     defaultValue={data?.designation || ""}
//                     placeholder="e.g. Head Teacher"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field label="Email" required icon={<Mail size={16} />}>
//                   <input
//                     type="email"
//                     name="email"
//                     defaultValue={data?.email || ""}
//                     placeholder="admin@example.com"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field label="Contact Number" required icon={<Phone size={16} />}>
//                   <input
//                     type="tel"
//                     name="contactNo"
//                     defaultValue={data?.contactNo || ""}
//                     placeholder="+880 1XXXXXXXXX"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field
//                   label="Emergency Contact"
//                   required
//                   icon={<PhoneCall size={16} />}
//                 >
//                   <input
//                     type="tel"
//                     name="emergencyContactNo"
//                     defaultValue={data?.emergencyContactNo || ""}
//                     placeholder="+880 1XXXXXXXXX"
//                     className={`${inputBase} ${withIcon}`}
//                   />
//                 </Field>

//                 <Field
//                   label="Date of Birth"
//                   required
//                   icon={<CalendarDays size={16} />}
//                 >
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
//                     className={`${inputBase} ${withIcon}`}
//                   >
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
//                     className={`${inputBase} ${withIcon}`}
//                   >
//                     <option value="">Select blood group</option>
//                     {bloodGroups.map((group) => (
//                       <option key={group} value={group}>
//                         {group}
//                       </option>
//                     ))}
//                   </select>
//                 </Field>

//                 <Field label="Religion" required icon={<Church size={16} />}>
//                   <select
//                     name="religious"
//                     value={formSelectData.religious}
//                     onChange={handleSelectChange}
//                     className={`${inputBase} ${withIcon}`}
//                   >
//                     <option value="">Select religion</option>
//                     <option value="islam">Islam</option>
//                     <option value="hindu">Hindu</option>
//                     <option value="buddist">Buddhist</option>
//                   </select>
//                 </Field>

//                 <Field label="Address" required className="sm:col-span-2">
//                   <span className="pointer-events-none absolute left-3.5 top-3 text-slate-400">
//                     <MapPin size={16} />
//                   </span>
//                   <textarea
//                     name="address"
//                     rows={3}
//                     defaultValue={data?.address || ""}
//                     placeholder="Full address"
//                     className={`${inputBase} ${withIcon} resize-none`}
//                   />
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
//                 PNG, JPG or WEBP, up to 5MB.
//               </p>

//               <div className="mt-5 flex flex-col items-center gap-4">
//                 <div className="flex aspect-square w-full max-w-[220px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
//                   {profileImage ? (
//                     <img
//                       src={profileImage}
//                       alt={data?.name || "Profile photo"}
//                       className="h-auto w-full object-cover"
//                     />
//                   ) : (
//                     <div className="flex flex-col items-center gap-2 text-slate-400">
//                       <ImagePlus size={28} />
//                       <span className="text-xs">No image selected</span>
//                     </div>
//                   )}
//                 </div>

//                 <div className="flex w-full gap-2">
//                   <button
//                     type="button"
//                     onClick={() => imageInputRef.current?.click()}
//                     disabled={isUpdating}
//                     className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700 disabled:opacity-50"
//                   >
//                     <Upload size={16} />
//                     {profileImage ? "Replace" : "Upload"}
//                   </button>

//                   {profileImage && (
//                     <button
//                       type="button"
//                       onClick={handleRemoveImage}
//                       disabled={isUpdating}
//                       aria-label="Remove image"
//                       className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
//                     >
//                       <Trash2 size={16} />
//                     </button>
//                   )}
//                 </div>

//                 <input
//                   ref={imageInputRef}
//                   type="file"
//                   accept="image/png,image/jpeg,image/webp"
//                   onChange={handleImageChange}
//                   className="hidden"
//                 />
//               </div>
//             </section>
//           </div>
//         </div>
//       </form>
//     </main>
//   );
// };

// export default UpdateAdminProfilePage;


"use client";

import { Loader } from "@/components/Loader";
import { useLocale } from "@/components/common/locale-provider";
import {
  useUpdateUserMutation,
  useUserQuery,
} from "@/redux/api/userApi";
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
  IdCard,
  ImagePlus,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  Save,
  ShieldCheck,
  Trash2,
  Upload,
  User,
  VenusAndMars,
} from "lucide-react";

type FormSelectData = {
  gender: string;
  dateOfBirth: string;
  bloodGroup: string;
  religious: string;
};

type PageProps = {
  params: {
    id: string;
  };
};

const inputBase =
  "block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 disabled:bg-slate-100";

const withIcon = "pl-10";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

/* =========================================================
   SMALL COMPONENTS
========================================================= */

const Field = ({
  label,
  required,
  icon,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}) => (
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
        <h2 className="text-base font-semibold text-slate-800">
          {title}
        </h2>

        <p className="mt-0.5 text-sm text-slate-500">
          {description}
        </p>
      </div>
    </header>

    <div className="p-6">{children}</div>
  </section>
);

/* =========================================================
   PAGE
========================================================= */

const UpdateAdminProfilePage = ({ params }: PageProps) => {
  const { t } = useLocale();
  const { id } = params;

  const router = useRouter();

  const { data, isLoading, isError } = useUserQuery(id);

  const [updateUser, { isLoading: isUpdating }] =
    useUpdateUserMutation();

  const imageInputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef<string | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [profileImage, setProfileImage] = useState<string>("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const [formSelectData, setFormSelectData] =
    useState<FormSelectData>({
      gender: "",
      dateOfBirth: "",
      bloodGroup: "",
      religious: "",
    });

  /* ---------- Load user data ---------- */

  useEffect(() => {
    if (!data) return;

    setFormSelectData({
      gender: data?.gender || "",
      dateOfBirth: data?.dateOfBirth
        ? String(data.dateOfBirth).slice(0, 10)
        : "",
      bloodGroup: data?.bloodGroup || "",
      religious: data?.religious || "",
    });

    const existingImage =
      data?.image || data?.profileImage || data?.photo;

    setProfileImage(
      Array.isArray(existingImage)
        ? existingImage[0] || ""
        : existingImage || "",
    );
  }, [data]);

  /* ---------- Release preview URL on unmount ---------- */

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const releasePreview = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  };

  /* ---------- Handlers ---------- */

  const handleSelectChange = (
    e: ChangeEvent<HTMLSelectElement | HTMLInputElement>,
  ) => {
    const { name, value } = e.target;

    setFormSelectData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error(t("profile.invalidImageFile"));
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error(t("profile.imageSizeLimit"));
      e.target.value = "";
      return;
    }

    releasePreview();

    const previewUrl = URL.createObjectURL(file);
    previewUrlRef.current = previewUrl;

    setSelectedImage(file);
    setProfileImage(previewUrl);
  };

  const handleRemoveImage = () => {
    releasePreview();
    setSelectedImage(null);
    setProfileImage("");

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const getValue = (name: string) =>
      (
        form.elements.namedItem(name) as
          | HTMLInputElement
          | HTMLTextAreaElement
      )?.value?.trim();

    const userId = getValue("userId");
    const role = getValue("role");
    const password = getValue("password");
    const name = getValue("name");
    const designation = getValue("designation");
    const contactNo = getValue("contactNo");
    const emergencyContactNo = getValue("emergencyContactNo");
    const email = getValue("email");
    const address = getValue("address");

    if (!name) return toast.error(t("profile.enterFullName"));
    if (!userId) return toast.error(t("profile.enterUserId"));
    if (!role) return toast.error(t("profile.enterRole"));
    if (!designation) return toast.error(t("profile.enterDesignation"));
    if (!password) return toast.error(t("profile.enterPassword"));

    if (password.length < 6) {
      return toast.error(t("profile.passwordMinLength"));
    }

    if (!email) return toast.error(t("profile.enterEmail"));
    if (!contactNo) return toast.error(t("profile.enterContactNumber"));

    if (!emergencyContactNo) {
      return toast.error(t("profile.enterEmergencyContact"));
    }

    if (!formSelectData.gender) {
      return toast.error(t("profile.selectGender"));
    }

    if (!formSelectData.religious) {
      return toast.error(t("profile.selectReligion"));
    }

    if (!formSelectData.bloodGroup) {
      return toast.error(t("profile.selectBloodGroup"));
    }

    if (!formSelectData.dateOfBirth) {
      return toast.error(t("profile.selectDateOfBirth"));
    }

    if (!address) {
      return toast.error(t("profile.enterAddress"));
    }

    const updateData = {
      userId,
      role,
      password,
      name,
      designation,
      contactNo,
      emergencyContactNo,
      email,
      address,
      gender: formSelectData.gender,
      dateOfBirth: formSelectData.dateOfBirth,
      bloodGroup: formSelectData.bloodGroup,
      religious: formSelectData.religious,
    };

    const formData = new FormData();

    formData.append("data", JSON.stringify(updateData));

    if (selectedImage) {
      formData.append("file", selectedImage);
    }

    try {
      const res = await updateUser({
        id,
        data: formData,
      }).unwrap();

      if (res?.id) {
        toast.success(t("profile.updateSuccess"));
        router.push("/profile/admin");
      } else {
        toast.error(t("profile.updateFailed"));
      }
    } catch (error: any) {
      console.error("Profile update error:", error);

      toast.error(
        error?.data?.message ||
          error?.message ||
          t("profile.updateTryAgain"),
      );
    }
  };

  /* ---------- Loading / error ---------- */

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">
            {t("profile.unableToLoadProfile")}
          </h2>

          <p className="mt-1.5 text-sm text-slate-500">
            {t("profile.adminCouldNotLoad")}
          </p>

          <button
            type="button"
            onClick={() => router.push("/profile/admin")}
            className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            {t("profile.backToProfile")}
          </button>
        </div>
      </div>
    );
  }

  /* ---------- UI ---------- */

  return (
    <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <form onSubmit={handleUpdate} className="mx-auto max-w-6xl">
        {/* HEADER */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => router.push("/profile/admin")}
              disabled={isUpdating}
              aria-label={t("profile.backToProfile")}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50"
            >
              <ArrowLeft size={18} />
            </button>

            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                {t("profile.editAdmin")}
              </h1>

              <p className="mt-0.5 text-sm text-slate-500">
                {t("profile.updateAccountContactPersonal")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.push("/profile/admin")}
              disabled={isUpdating}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
            >
              {t("profile.cancel")}
            </button>

            <button
              type="submit"
              disabled={isUpdating}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isUpdating ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  {t("profile.saving")}
                </>
              ) : (
                <>
                  <Save size={16} />
                  {t("profile.saveChanges")}
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* LEFT: FORM SECTIONS */}
          <div className="space-y-6 lg:col-span-2">
            <SectionCard
              title={t("profile.accountAccess")}
              description={t("profile.loginCredentialsAndRole")}
              icon={<Lock size={18} />}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field
                  label={t("profile.userId")}
                  required
                  icon={<IdCard size={16} />}
                >
                  <input
                    type="text"
                    name="userId"
                    defaultValue={data?.userId || ""}
                    placeholder={t("profile.uniqueUserId")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("profile.role")}
                  required
                  icon={<ShieldCheck size={16} />}
                >
                  <input
                    type="text"
                    name="role"
                    defaultValue={data?.role || ""}
                    placeholder={t("profile.rolePlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("profile.password")}
                  required
                  className="sm:col-span-2"
                  icon={<Lock size={16} />}
                >
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    defaultValue={data?.password || ""}
                    placeholder={t("profile.passwordPlaceholder")}
                    className={`${inputBase} ${withIcon} pr-11`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? t("profile.hidePassword")
                        : t("profile.showPassword")
                    }
                    title={
                      showPassword
                        ? t("profile.hidePassword")
                        : t("profile.showPassword")
                    }
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </Field>
              </div>
            </SectionCard>

            <SectionCard
              title={t("profile.personalAndContact")}
              description={t("profile.identityContactAndAddress")}
              icon={<User size={18} />}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field
                  label={t("profile.fullName")}
                  required
                  icon={<User size={16} />}
                >
                  <input
                    type="text"
                    name="name"
                    defaultValue={data?.name || ""}
                    placeholder={t("profile.enterFullNamePlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("profile.designation")}
                  required
                  icon={<BriefcaseBusiness size={16} />}
                >
                  <input
                    type="text"
                    name="designation"
                    defaultValue={data?.designation || ""}
                    placeholder={t("profile.designationPlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("profile.email")}
                  required
                  icon={<Mail size={16} />}
                >
                  <input
                    type="email"
                    name="email"
                    defaultValue={data?.email || ""}
                    placeholder={t("profile.emailPlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("profile.contactNumber")}
                  required
                  icon={<Phone size={16} />}
                >
                  <input
                    type="tel"
                    name="contactNo"
                    defaultValue={data?.contactNo || ""}
                    placeholder={t("profile.phonePlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("profile.emergencyContact")}
                  required
                  icon={<PhoneCall size={16} />}
                >
                  <input
                    type="tel"
                    name="emergencyContactNo"
                    defaultValue={data?.emergencyContactNo || ""}
                    placeholder={t("profile.phonePlaceholder")}
                    className={`${inputBase} ${withIcon}`}
                  />
                </Field>

                <Field
                  label={t("profile.dateOfBirth")}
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
                  label={t("profile.gender")}
                  required
                  icon={<VenusAndMars size={16} />}
                >
                  <select
                    name="gender"
                    value={formSelectData.gender}
                    onChange={handleSelectChange}
                    className={`${inputBase} ${withIcon}`}
                  >
                    <option value="">
                      {t("profile.selectGenderOption")}
                    </option>
                    <option value="male">{t("profile.gender")}</option>
                    <option value="female">{t("profile.gender")}</option>
                  </select>
                </Field>

                <Field
                  label={t("profile.bloodGroup")}
                  required
                  icon={<Droplets size={16} />}
                >
                  <select
                    name="bloodGroup"
                    value={formSelectData.bloodGroup}
                    onChange={handleSelectChange}
                    className={`${inputBase} ${withIcon}`}
                  >
                    <option value="">
                      {t("profile.selectBloodGroupOption")}
                    </option>

                    {bloodGroups.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  label={t("profile.religion")}
                  required
                  icon={<Church size={16} />}
                >
                  <select
                    name="religious"
                    value={formSelectData.religious}
                    onChange={handleSelectChange}
                    className={`${inputBase} ${withIcon}`}
                  >
                    <option value="">
                      {t("profile.selectReligionOption")}
                    </option>
                    <option value="islam">{t("profile.islam")}</option>
                    <option value="hindu">{t("profile.hindu")}</option>
                    <option value="buddist">{t("profile.buddhist")}</option>
                  </select>
                </Field>

                <Field
                  label={t("profile.address")}
                  required
                  className="sm:col-span-2"
                >
                  <span className="pointer-events-none absolute left-3.5 top-3 text-slate-400">
                    <MapPin size={16} />
                  </span>

                  <textarea
                    name="address"
                    rows={3}
                    defaultValue={data?.address || ""}
                    placeholder={t("profile.fullAddressPlaceholder")}
                    className={`${inputBase} ${withIcon} resize-none`}
                  />
                </Field>
              </div>
            </SectionCard>
          </div>

          {/* RIGHT: PROFILE PHOTO */}
          <div className="lg:col-span-1">
            <section className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-800">
                {t("profile.profilePhoto")}
              </h2>

              <p className="mt-0.5 text-sm text-slate-500">
                {t("profile.imageUploadLimit")}
              </p>

              <div className="mt-5 flex flex-col items-center gap-4">
                <div className="flex aspect-square w-full max-w-[220px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt={data?.name || t("profile.profilePhoto")}
                      className="h-auto w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <ImagePlus size={28} />

                      <span className="text-xs">
                        {t("profile.noImageSelected")}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex w-full gap-2">
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    disabled={isUpdating}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700 disabled:opacity-50"
                  >
                    <Upload size={16} />

                    {profileImage
                      ? t("profile.replaceImage")
                      : t("profile.uploadImage")}
                  </button>

                  {profileImage && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      disabled={isUpdating}
                      aria-label={t("profile.removeImage")}
                      title={t("profile.removeImage")}
                      className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  aria-label={t("profile.uploadImage")}
                  className="hidden"
                />
              </div>
            </section>
          </div>
        </div>
      </form>
    </main>
  );
};

export default UpdateAdminProfilePage;
