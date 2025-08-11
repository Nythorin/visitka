import { MorphingText } from '@/components/magicui/morphing-text'
const Header = () => {
	return (
		<header className='flex justify-between text-2xl px-9 py-4 bg-[#0B0B0B]'>
			<div>
				<MorphingText texts={['Nythorin', 'dev']} />
			</div>
			<div className='flex gap-3'>
				<a href='/'>home</a>
				<a href='/contacts'>contacts</a>
				<a href='/policy'>policy</a>
			</div>
		</header>
	)
}

export default Header
