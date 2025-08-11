import { FaGithub, FaVk } from 'react-icons/fa'
import { RiTelegram2Fill } from 'react-icons/ri'
const Contacts = () => {
	return (
		<div className='flex flex-col justify-center items-center pt-[25%] gap-3'>
			<div className='flex border-2 rounded-2xl px-7 py-2 min-w-[320px] gap-2 hover:bg-cyan-950'>
				<FaVk className='w-6 h-6 ' />
				<a href=''>VK</a>
			</div>
			<div className=' flex border-2 rounded-2xl px-7 py-2 min-w-[320px] gap-2 hover:bg-blue-400'>
				<RiTelegram2Fill className='w-6 h-6 ' />
				<a href=''>Telegram</a>
			</div>
			<div className='flex border-2 rounded-2xl px-7 py-2 min-w-[320px] gap-2 hover:bg-gray-500'>
				<FaGithub className='w-6 h-6' />
				<a href='https://github.com/Nythorin'>Github</a>
			</div>
		</div>
	)
}

export default Contacts
