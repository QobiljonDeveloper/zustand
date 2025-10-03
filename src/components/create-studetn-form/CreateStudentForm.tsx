import { memo, useState } from "react";
import Title from "../ui/Title";
import { useUsersApi } from "../../api/hooks/useStudent";
import { REGIONS } from "../../static";

const CreateStudentForm = () => {
  const { createUser } = useUsersApi();
  const regions = REGIONS;

  const [name, setName] = useState("");
  const [last, setLast] = useState("");
  const [gender, setGender] = useState("");
  const [region, setRegion] = useState("");

  const handleChange = (event: any) => {
    setGender(event.target.value);
  };

  const handleChangeRegion = (event: any) => {
    setRegion(event.target.value);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const payload = {
      f_name: name,
      l_name: last,
      gender,
      adderess: region,
    };

    createUser.mutateAsync(payload);

    setName("");
    setLast("");
    setGender("");
    setRegion("");
  };
  return (
    <div className="max-w-[600px] w-full">
      <Title className="mb-3">Create</Title>
      <form onSubmit={handleSubmit} action="">
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          className="w-full border rounded-xl h-10 indent-3 border-slate-200 mb-3"
          placeholder="first name"
        />
        <input
          type="text"
          onChange={(e) => setLast(e.target.value)}
          className="w-full border rounded-xl h-10 indent-3 border-slate-200 mb-3"
          value={last}
          placeholder="last name"
        />
        <select
          onChange={handleChange}
          className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
          name=""
          id=""
        >
          <option value="" hidden>
            Gender
          </option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <select
          onChange={handleChangeRegion}
          className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
          name=""
          id=""
        >
          <option value="" hidden>
            Region
          </option>
          {regions?.map((item: any, inx) => (
            <option key={inx} value={item}>
              {item}
            </option>
          ))}
        </select>
        <button className="w-full rounded-xl h-10 mb-3 bg-blue-500 text-white">
          Submit
        </button>
      </form>
    </div>
  );
};

export default memo(CreateStudentForm);
