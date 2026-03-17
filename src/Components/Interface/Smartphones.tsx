import { useState } from 'react';
interface Phone{
    model: string;
    brand: string;
    price: number;
}

const PhonesList = () => {
    const [Phones] = useState<Phone[]>([
        {model: "A12", brand: "Noe", price: 200000},
        {model: "B15", brand: "Ipa", price: 160000},
        {model: "K24", brand: "Fah", price: 250000},
    ]);

    return (
        <div>
            {Phones.map((phone) => (
              <div>{phone.brand} {phone.model} Giá: {phone.price}</div>
            ))}
        </div>
    );
}

export default PhonesList;