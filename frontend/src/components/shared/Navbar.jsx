import { Link, useNavigate } from 'react-router-dom';
import { PopoverTrigger, PopoverContent, Popover } from '../ui/popover';
import {
    Avatar,
    AvatarImage,
} from "@/components/ui/avatar"
import { User2, LogOut } from 'lucide-react';
import { Button } from '../ui/button';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';
import { USER_API_END_POINT } from '@/utiles/constant';

const Navbar = () => {
    const {user} = useSelector(store=>store.auth);
    const dispatch=useDispatch();
    const navigate = useNavigate();

   const  logoutHandler = async ()=>{
    try{
        const res=await axios.get(`https://rozgarsetu-git.onrender.com/api/v1/user/logout`,{withCredentials:true});
        if(res.data.success){
            dispatch(setUser(null));
            navigate('/');
            toast.success(res.data.message);

        }

    }catch(error){
        console.log(error);
        toast.error(error.response.data.message);
    }

    }
    return (
        <div className='bg-white'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16'>

                <div>

                    <h1 className='text-2xl font-bold '>Rozgar<span className='text-[#F83002]'>Setu</span></h1>
                </div>
                <div className='flex items-center gap-12'>
                    <ul className='flex font-medium items-center gap-5'>
                        <li> <Link to="/">Home</Link></li>
                        <li><Link to="/Jobs">Jobs</Link></li>
                        <li><Link to="/Browse">Browse</Link></li>
                    </ul>
                    {
                        !user ? (
                            <div className='flex item-center gap-12'>
                                <Link to="/login"><Button variant="outline">Login</Button></Link>
                                <Link to="/signup"><Button className='bg-[#6A38C2] hover:bg-[#6A38C2]'>Signup</Button></Link>
                            </div>
                        ) : (
                    <Popover >
                        <PopoverTrigger asChild>
                            {/* <Button variant="outline">Open popover</Button> */}
                            <Avatar className="cursor-pointer">
                                <AvatarImage src={user?.profile?.profilePhoto} alt="shadcn" />
                            </Avatar>
                        </PopoverTrigger>
                        <PopoverContent className="w-88">
                            <div className='flex gap-4 space-y-2'>
                                <Avatar className="cursor-pointer">
                                    <AvatarImage src={user?.profile?.profilePhoto} alt="shadcn" />

                                </Avatar>
                                <div>
                                    <h4 className='font-medium'>{user?.profile?.name}</h4>
                                    <p className='text-sm text-muted-foreground'>{user?.profile?.title}</p>
                                </div>
                            </div>
                            <div className='flex flex-col my-2 gap-600'>
                                <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                    <User2 />
                                    <Button variant="link"><Link to="/profile">View Profile</Link></Button>
                                </div>
                                <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                    <LogOut />
                                    <Button onClick={logoutHandler} variant="link">Logout</Button>
                                </div>
                            </div>
                        </PopoverContent>
                    </Popover>
                        )
                }
            </div>
            </div>
            </div> 
    );
};
export default Navbar;