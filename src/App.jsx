import StopWatch from './components/StopWatch'

const App = () => {
	return (
		<div
			className='flex justify-center h-screen w-screen lato-gfont overflow-hidden relative'
			>
			<StopWatch />
			
			{/* /stop.watch/ is github repository name: for production  */}
			{/* resource url pattern: ./stop.watch/<resour-path>.ext  */}

			<video src="/stop.watch/diwali-cracker-background.mp4" autoPlay muted playsInline loop
				className='h-full w-full object-cover'
			></video>

		</div>
	)
}

export default App
