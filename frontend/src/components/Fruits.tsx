import { useState } from 'react'
import { api } from '../api'
import AddFruitForm from './AddFruitForm'

interface Fruits {
	name: string
}

const Fruits = () => {
	const [fruits, setFruits] = useState<Fruits[]>([])

	const fetchFruits = async () => {
		try {
			const res = await api.get('/fruits')
			setFruits(res.data.fruits)
		} catch (error) {
			console.log('Fruits error', error)
		}
	}

	const addFruit = async (fruitName: string) => {
		try {
			await api.post('/fruits', { name: fruitName })
			fetchFruits()
		} catch (error) {
			console.log('Fruits error', error)
		}
	}

	return (
		<div>
			<h2>Fruits List</h2>
			<ul>
				{fruits?.map((fruit, index) => (
					<li key={index}>{fruit.name}</li>
				))}
			</ul>
			<AddFruitForm addFruit={addFruit} />
		</div>
	)
}

export default Fruits
