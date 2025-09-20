import React, { FormEvent, useState, ChangeEvent,useEffect } from 'react'
import axios from 'axios';
interface FormData {
    userName: string,
    phoneNumber: number,
    email: string,
    noOfTickets: number
}

interface FormData1 {
    id: string,
    userName: string,
    phoneNumber: number,
    email: string,
    noOfTickets: number
}
const Contact: React.FC = () => {

    const [success, setSuccess] = useState("");
    const [id, setId] = useState('');
    const [mandatory, setMandatory] = useState<boolean>(false)
    const [message,setMessage]=useState("")
    const [data, setData] = useState<FormData1>({
        id: '',
        userName: '',
        phoneNumber: 0,
        email: '',
        noOfTickets: 0
    });

    const [formData, setformData] = useState<FormData>({
        userName: '',
        phoneNumber: 0,
        email: '',
        noOfTickets: 0
    })


    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name === 'id') {
            setId(value);
        }
        else {
            setformData({
                ...formData,
                [name]: name === "phoneNumber" || name === "noOfTickets" ? Number(value) : value
            }

            )
        }
    }

    const validate = (): boolean => {
        return Object.values(formData).every((value) => {
            if (typeof value == 'string') return value !==''
            if (typeof value == 'number') return value > 0
            return false
        })

    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
                
        e.preventDefault();
        if (!validate()) {
            setMandatory(true)
            setMessage("Please fill all the fields");
            return 
        }

        try {
            await axios.post('http://localhost:4000/Customers', formData);
            setformData({
                userName: '',
                phoneNumber: 0,
                email: '',
                noOfTickets: 0
            })
            setMessage('')
            setSuccess("Your response has been recorded");
            setTimeout(()=>setSuccess(""),2000);
        }
        catch (err) {
            console.log(err);
        }
    }




    const handleclick = async () => {

        await axios.get(`http://localhost:4000/Customers/${id}`).then((res) => {
            setData(res.data);
        }).catch((err) => {
            console.log(err);
        })
    }

    return (

        <div style={{ width: '30%', margin: 'auto', padding: 20 }}>
            <h1 style={{ textAlign: "center" }}>Contact Us</h1>
            <form className='form' onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label htmlFor='userName' >UserName</label>
                    <input name='userName' type='text' className='form-control' value={formData.userName} placeholder='Enter UserName' onChange={handleChange}></input>
                </div>
                <div className='form-group'>
                    <label htmlFor='phoneNumber' >PhoneNumber</label>
                    <input name='phoneNumber' type='number' className='form-control' value={formData.phoneNumber} placeholder='Enter PhoneNumber' onChange={handleChange}></input>
                </div>
                <div className='form-group'>
                    <label htmlFor='email' >Email</label>
                    <input name='email' type='email' className='form-control' value={formData.email} placeholder='Enter Email' onChange={handleChange}></input>
                </div>
                <div className='form-group'>
                    <label htmlFor='noOfTickets' >No of Tickets</label>
                    <input name='noOfTickets' type='number' className='form-control' value={formData.noOfTickets} placeholder='No.of Tickets' onChange={handleChange}></input>
                </div>
                <button type='submit' className='btn btn-primary mt-3'>Submit</button>
                {mandatory && <p>{message}</p>}
                {success && <p style={{ color: 'green' }}>{success}</p>}
            </form>

            <p style={{ textAlign: 'center' }}>Or</p>
            <label className='form-label' htmlFor='userId'>Enter UserId</label>
            <input type='text' name='id' className='form-control' placeholder='Enter UserId' onChange={handleChange}></input>
            <button className='btn btn-primary mt-3' onClick={handleclick}>Get Details</button>
            <table className='table table-bordered'>
                <tr>
                    <th>UserName</th>
                    <th>PhoneNumber</th>
                    <th>Email</th>
                    <th>No of Tickets</th>
                </tr>
                <tr>
                    <td className='p-3'>{data.userName}</td>
                    <td className='p-3'> {data.phoneNumber}</td>
                    <td className='p-3'>{data.email}</td>
                    <td className='p-3'>{data.noOfTickets}</td>
                </tr>
            </table>

        </div>

    )
}

export default Contact;
