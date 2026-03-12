import type { FC } from 'react'
import { FormEvent, useState } from 'react'

interface IFruitForm {
	addFruit: (name: string) => void
}

const AddFruitForm: FC<IFruitForm> = ({ addFruit }) => {
	const [fruitName, setFruitName] = useState<string>('')

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		if (fruitName.length) {
			addFruit(fruitName)
			setFruitName('')
		}
	}

	return (
		<form onSubmit={handleSubmit}>
			<input
				type="text"
				required
				value={fruitName}
				onChange={e => setFruitName(e.target.value)}
				placeholder="enter fruit name"
			/>
			<button type="submit">Add fruit</button>
		</form>
	)
}

export default AddFruitForm
