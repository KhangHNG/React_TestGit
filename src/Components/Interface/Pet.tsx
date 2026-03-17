import { useState } from 'react';
interface Pet{
    name: string;
    age: number;
}

const PetsList = () => {
    const [Pets] = useState<Pet[]>([
        {name: "Dog", age: 5},
        {name: "Cat", age: 6},
        {name: "Fox", age: 17}
    ]);
    return(
        <ul>
            {Pets.map((Pet) => (
            <li>Name: {Pet.name} - Age: {Pet.age}</li>
        ))}
        </ul>
    )

}

export default PetsList;