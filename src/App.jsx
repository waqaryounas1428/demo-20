import { useEffect, useState } from 'react'
import { Data } from './CRUD/Employee.jsx'
import './App.css'
function App() {
  const [employee, setEmployee] = useState([])
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [age, setAge] = useState(0)
  const [id, setId] = useState(0)
  const [isUpdate, setUpdate] = useState(false)

  useEffect(() => {
    setEmployee(Data)
  }, []);

  const handleDelete = (id) => {
    if (id > 0) {
      if (window.confirm("are you sure want to delete?")) {
        const newEmployee = employee.filter((item) => item.id !== id)
        setEmployee(newEmployee)
      }
    }
  }

  const handleEdit = (id) => {
    const dt = employee.filter((item) => item.id === id);
    if (dt !== undefined) {
      setUpdate(true);
      setFirstName(dt[0].name);
      setLastName(dt[0].lastName);
      setAge(dt[0].age);
      setId(dt[0].id);
    }
  }


  const handleSave = (e) => {
    e.preventDefault();
    const dt = [...employee,];
    const newEmployee = {
      id : dt.length + 1,
      name: firstName,
      lastName : lastName,
      age : age,
    }
    dt.push(newEmployee)
    setEmployee(dt);
  }

  const handleUpdate = () => {
  const dt = [...employee];

  
  const index = dt.findIndex(item => item.id === id);

  
  if (index !== -1) {
    dt[index].name = firstName;
    dt[index].lastName = lastName;
    dt[index].age = age;

    
    setEmployee(dt);
    handleClean();
    setUpdate(false);
  }
}


  const handleClean = () => {
    setFirstName('');
    setLastName('');
    setAge(0);
    setId(0);
    setUpdate(false);
  }



  return (
    <div className="app">

      <div style={{ display: 'flex', justifyContent: 'center', textAlign: 'center', marginTop: '15px', marginBottom: '15px' }}>
        <div>
          <label htmlFor="First Name">First Name</label>
          <input type="text" id="First Name" placeholder='Enter First Name' onChange={(e) => setFirstName(e.target.value)} value={firstName} />
        </div>

        <div>
          <label htmlFor="Last Name">Last Name</label>
          <input type="text" id="Last Name" placeholder='Enter Last Name' onChange={(e) => setLastName(e.target.value)} value={lastName} />
        </div>

        <div>
          <label htmlFor="age">Age</label>
          <input type="text" id="Age" placeholder='Enter Age' onChange={(e) => setAge(e.target.value)} value={age} />
        </div>
        <div>
          {
  !isUpdate ?
    <button className='btn btn-sm btn-primary' onClick={handleSave}>Save</button>
    :
    <button className='btn btn-sm btn-primary' onClick={handleUpdate}>Update</button>
}
          <button className='btn btn-sm btn-danger' onClick={handleClean} > Clear</button>
        </div>

      </div>



      <table className='table table-hover'>
        <thead>
          <tr>
            <th>Sr.no</th>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employee.map((item, index) => (
            <tr key={item.id}>
              <td className='td bg red'>{index + 1}</td>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.lastName}</td>
              <td>{item.age}</td>
              <td>
                <button className='btn btn-sm btn-primary' onClick={() => handleEdit(item.id)}>
                  Edit
                </button>
                <button className='btn btn-sm btn-danger' onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App