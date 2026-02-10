import { useState, useEffect } from 'react'
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
    const [showPassword, setshowPassword] = useState(false);
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([]);

    const getPassword = async () => {
      let req = await fetch("http://localhost:3000/") ;
        let passwords = await req.json();
        console.log(passwords);
        setpasswordArray((passwords))
    }
    
    useEffect(() => {
        getPassword()
    }, [])

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const savePassword = async () => {
        if(form.site.length > 3 && form.username.length > 3 && form.password.length > 3){
        setpasswordArray([...passwordArray, {...form, id: uuidv4()}])
        let res = await fetch("http://localhost:3000/", {method: "POST", headers:{"content-type": "application/json"}, body: JSON.stringify({...form, id: uuidv4()}) });
        console.log([...passwordArray, form]);
        setForm({site:"", username:"", password:""})
        toast('Password Saved!',{
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark"
        });
    }
    else{
        toast(`Password not saved`);
    }
    
    }

    const deletePassword = async (id) => {
        let c = confirm("Do you want to delete the Password?");
        if(c){
        setpasswordArray(passwordArray.filter(item => item._id !== id))
        let res = await fetch("http://localhost:3000/", {method: "DELETE", headers:{"content-type": "application/json"}, body: JSON.stringify({id:id}) });
        toast('Password Deleted!',{
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark"
        });
        }
    }

    return (
        <>
            <div className="fixed inset-0 -z-10 w-full h-full [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>

            <div className="mycontainer min-h-screen flex flex-col items-center justify-center p-3 sm:p-4 py-16 sm:py-20 gap-6 sm:gap-8">
                <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-4 sm:p-6 md:p-8 w-full max-w-2xl">

                    {/* Header */}
                    <div className="text-center mb-6 sm:mb-8">
                        <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3'>
                            🔐 Passify
                        </h1>
                        <p className='text-blue-200 text-base sm:text-lg'>Store Your Passwords with Safety</p>
                    </div>

                    {/* Form */}
                    <div className='flex flex-col gap-4 sm:gap-6'>

                        {/* Website URL Input */}
                        <div className='flex flex-col gap-2'>
                            <label className='text-white font-medium text-sm'>Website URL</label>
                            <input
                                value={form.site}
                                onChange={handleChange}
                                type="text"
                                name='site'
                                placeholder='https://example.com'
                                className='bg-white bg-opacity-20 backdrop-blur-sm text-white placeholder-blue-200 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm sm:text-base'
                            />
                        </div>

                        {/* Username and Password Row */}
                        <div className="flex flex-col md:flex-row gap-4">

                            {/* Username Input */}
                            <div className='flex flex-col gap-2 flex-1'>
                                <label className='text-white font-medium text-sm'>Username</label>
                                <input value={form.username}
                                    onChange={handleChange}
                                    type="text"
                                    name='username'
                                    placeholder='Enter username'
                                    className='bg-white bg-opacity-20 backdrop-blur-sm text-white placeholder-blue-200 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm sm:text-base'
                                />
                            </div>

                            {/* Password Input */}
                            <div className='flex flex-col gap-2 flex-1'>
                                <label className='text-white font-medium text-sm'>Password</label>
                                <div className='relative'>
                                    <input
                                        value={form.password}
                                        onChange={handleChange}
                                        name='password'
                                        type={showPassword ? "text" : 'password'}
                                        placeholder='Enter password'
                                        className='w-full bg-white bg-opacity-20 backdrop-blur-sm text-white placeholder-blue-200 px-3 sm:px-4 py-2.5 sm:py-3 pr-10 sm:pr-12 rounded-lg border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm sm:text-base'
                                    />
                                    <button type="button" onClick={() => setshowPassword(!showPassword)} className='absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-blue-200 hover:text-white transition-colors text-lg sm:text-xl'>
                                        {showPassword ? '🙈' : '👁️'}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Save Button */}
                        <button onClick={savePassword} className='bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-center gap-2 mt-2 text-sm sm:text-base'>
                            <span>💾</span>
                            Save Password
                        </button>
                    </div>
                </div>

                {/* Saved Passwords Table */}
                <div className="passwords w-full max-w-2xl bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-4 sm:p-6 md:p-8">
                    <h2 className='text-white text-xl sm:text-2xl font-semibold mb-4 sm:mb-6'>Your Passwords</h2>
                    
                    {passwordArray.length === 0 ? (
                        <div className='text-center py-6 sm:py-8'>
                            <p className='text-blue-200 text-sm'>No passwords saved yet</p>
                        </div>
                    ) : (
                        <div className='overflow-x-auto -mx-4 sm:mx-0'>
                            <div className='inline-block min-w-full align-middle'>
                                <table className="w-full text-white min-w-[600px]">
                                    <thead>
                                        <tr className='border-b border-white border-opacity-20'>
                                            <th className='text-left py-2 sm:py-3 px-2 sm:px-4 text-blue-200 font-semibold text-xs sm:text-sm'>Website</th>
                                            <th className='text-left py-2 sm:py-3 px-2 sm:px-4 text-blue-200 font-semibold text-xs sm:text-sm'>Username</th>
                                            <th className='text-left py-2 sm:py-3 px-2 sm:px-4 text-blue-200 font-semibold text-xs sm:text-sm'>Password</th>
                                            <th className='text-left py-2 sm:py-3 px-2 sm:px-4 text-blue-200 font-semibold text-xs sm:text-sm'>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {passwordArray.map((item, index) => (
                                            <tr key={index} className='border-b border-white border-opacity-10 hover:bg-white hover:bg-opacity-5 transition-colors'>
                                                <td className='py-2 sm:py-3 px-2 sm:px-4 text-blue-100 text-xs sm:text-sm break-all'>{item.site}</td>
                                                <td className='py-2 sm:py-3 px-2 sm:px-4 text-blue-100 text-xs sm:text-sm break-all'>{item.username}</td>
                                                <td className='py-2 sm:py-3 px-2 sm:px-4 text-blue-100 text-xs sm:text-sm'>{'•'.repeat(item.password.length)}</td>
                                                <td className='py-2 sm:py-3 px-2 sm:px-4'>
                                                    <div className='flex flex-col sm:flex-row gap-2'>
                                                        <button className='bg-blue-500 bg-opacity-30 hover:bg-opacity-50 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg transition-all duration-200 text-xs sm:text-sm font-medium flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap'>
                                                            <span className='text-xs sm:text-base'>📋</span>
                                                            <span className='hidden sm:inline'>Copy</span>
                                                        </button>
                                                        <button 
                                                            onClick={() => deletePassword(item._id)}
                                                            className='bg-red-500 bg-opacity-30 hover:bg-opacity-50 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg transition-all duration-200 text-xs sm:text-sm font-medium flex items-center justify-center gap-1 sm:gap-1.5 hover:scale-105 whitespace-nowrap'
                                                        >
                                                            <span className='text-xs sm:text-base'>🗑️</span>
                                                            <span className='hidden sm:inline'>Delete</span>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Manager