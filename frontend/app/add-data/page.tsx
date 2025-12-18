'use client'
import Footer from "@/components/PartialComponents/footer";
import Header from "@/components/PartialComponents/header";
import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "@/lib/axios"
import { useRouter, useSearchParams } from "next/navigation";

const AddStudentData = () => {

  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [formData, setFormData] = useState({
    id: '',
    full_name: '',
    father_name: '',
    phone_number: '',
    email: '',
    cgpa: '',
    age: '',
    degree_name: ''
  });
  useEffect(() => {
    if (id) {
      axios.get(`/api/students-data/${id}`).then((response) => {
        const data = response.data;
        setFormData({
          id: data.id,
          full_name: data.Full_Name,
          father_name: data.Father_Name,
          phone_number: data.Phone_Number,
          email: data.Email,
          cgpa: data.CGPA,
          age: data.Age,
          degree_name: data.Degree_Name
        });
      })
    }
  }, [id]);


  function onSubmitFunc(e: any) {
    e.preventDefault();
    if (id) {
      axios.put(`/api/students-data/${id}`, formData).then(() => {
        alert("Data has been updated");
        router.push("/student-data");
      });
      setFormData({
        id: '',
        full_name: '',
        father_name: '',
        phone_number: '',
        email: '',
        cgpa: '',
        age: '',
        degree_name: ''
      });
    }
    else {
      let url = '/api/students-data';
      axios.post(url, formData).then((response) => {
        console.log("Data has been Added", response.data);
        alert("Data Has Been Added");
        router.push('/student-data');
      });

      setFormData({
        id: '',
        full_name: '',
        father_name: '',
        phone_number: '',
        email: '',
        cgpa: '',
        age: '',
        degree_name: ''
      });
    }
  }

  function onChangefunc(e: any) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      <Header />
      <div className="py-20 m-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2">
          <div className="item1 m-auto">
            <h1 className="text-white text-3xl text-center mb-2">Add Student Data</h1>
            <p className="text-center mb-5"><strong>Note: </strong>Only admin can enter data</p>

            <form className="max-w-md mx-auto" method="POST" onSubmit={onSubmitFunc}>
              {/* Full Name */}
              <div className="relative z-0 w-full mb-5 group">
                <input
                  type="text"
                  name="id"
                  value={formData.id}
                  onChange={onChangefunc}
                  placeholder=" "
                  required
                  className="hidden block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
                />
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={onChangefunc}
                  placeholder=" "
                  required
                  className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
                />
                <label htmlFor="full_name" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                  Full Name
                </label>
              </div>

              {/* Father Name */}
              <div className="relative z-0 w-full mb-5 group">
                <input
                  type="text"
                  name="father_name"
                  value={formData.father_name}
                  onChange={onChangefunc}
                  placeholder=" "
                  required
                  className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
                />
                <label htmlFor="father_name" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                  Father Name
                </label>
              </div>

              {/* Phone Number */}
              <div className="relative z-0 w-full mb-5 group">
                <input
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={onChangefunc}
                  placeholder=" "
                  required
                  className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
                />
                <label htmlFor="phone_number" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                  Phone Number
                </label>
              </div>

              {/* Email */}
              <div className="relative z-0 w-full mb-5 group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={onChangefunc}
                  placeholder=" "
                  required
                  className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
                />
                <label htmlFor="email" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                  Email Address
                </label>
              </div>

              {/* CGPA & Age */}
              <div className="grid md:grid-cols-2 md:gap-6">
                {/* CGPA */}
                <div className="relative z-0 w-full mb-5 group">
                  <input
                    type="number"
                    step="0.01"
                    max="4"
                    name="cgpa"
                    value={formData.cgpa}
                    onChange={onChangefunc}
                    placeholder=" "
                    required
                    className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
                  />
                  <label htmlFor="cgpa" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                    CGPA
                  </label>
                </div>

                {/* Age */}
                <div className="relative z-0 w-full mb-5 group">
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={onChangefunc}
                    placeholder=" "
                    required
                    className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
                  />
                  <label htmlFor="age" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                    Age
                  </label>
                </div>
              </div>

              {/* Degree Name */}
              <div className="relative z-0 w-full mb-6 group">
                <input
                  type="text"
                  name="degree_name"
                  value={formData.degree_name}
                  onChange={onChangefunc}
                  placeholder=" "
                  required
                  className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
                />
                <label htmlFor="degree_name" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                  Degree Name
                </label>
              </div>

              {/* Submit Button */}
              <button onClick={onSubmitFunc}
                type="submit"
                className="text-white bg-gray-900 hover:bg-gray-800 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 text-sm px-4 py-2.5 rounded-3xl w-full">
                Submit
              </button>
            </form>
          </div>

          <div className="item2 m-auto">
            <Image
              src="/assets/homeimages/adddata.jpg"
              alt="Add data"
              width={500}
              height={500}
              className="object-cover rounded-3xl"
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default AddStudentData;
