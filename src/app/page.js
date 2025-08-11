import { HyperText } from '@/components/magicui/hyper-text'
import { SparklesText } from '@/components/magicui/sparkles-text'
export default function Home() {
	return (
		<div>
			<div className='flex flex-col justify-center items-center mt-[15%] overflow-y-hidden '>
				<h1>
					<HyperText
						className='text-7xl uppercase font-extrabold text-cyan-950 
           [text-shadow:_2px_2px_0_#252321,_6px_6px_0_#252321]'
						duration={3600}
					>
						Nythorin
					</HyperText>
				</h1>{' '}
				<SparklesText
					colors={{ first: '#A09PLE', second: '#OP7FE3' }}
					sparklesCount={50}
					className='font-mono border-r-2 border-black text-2xl font-extrabold text-white drop-shadow-[0_0_8px_#3b82f6] animate-neonGlow'
				>
					я начинающий js програмист
				</SparklesText>
				<div className='flex gap-16 mt-4'>
					<a className='border-2 border-amber-50 px-12 py-4 rounded-3xl hover:bg-blue-400'>
						Telegram
					</a>
					<a
						href='https://github.com/Nythorin'
						className='border-2 border-amber-50 px-12 py-4 rounded-3xl hover:bg-gray-500'
					>
						Github
					</a>
				</div>
			</div>
		</div>
	)
}
