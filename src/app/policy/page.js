import { TextAnimate } from '@/components/magicui/text-animate'
import { VideoText } from '@/components/magicui/video-text'
const Policy = () => {
	return (
		<div>
			<div className='flex w-full h-[200px] overflow-hidden mt-12'>
				<VideoText src='/12.mov'>Policy</VideoText>
			</div>
			<div className='flex justify-center'>
				<TextAnimate
					animation='blurIn'
					duration={2}
					as='h1'
					className='max-w-[350px] text-center text-neutral-500'
				>
					Lorem Ipsum is simply dummy text of the printing and typesetting
					industry. Lorem Ipsum has been the industry's standard dummy text ever
					since the 1500s, when an unknown printer took a galley of type and
					scrambled it to make a type specimen book. It has survived not only
					five centuries, but also the leap into electronic typesetting,
					remaining essentially unchanged. It was popularised in the 1960s with
					the release of Letraset sheets containing Lorem Ipsum passages, and
					more recently with desktop publishing software like Aldus PageMaker
					including versions of Lorem Ipsum.
				</TextAnimate>
			</div>
		</div>
	)
}

export default Policy
