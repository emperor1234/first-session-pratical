import React from 'react';

const Hello = ({name, age}) => {
    const bornYear = ()=> new Date().getFullYear() -age

    //const { } = props
    return (
        <div>
            <p>
                Hello {name}, you are {age} years old
            </p>
            <p>
                So you were probably born in {bornYear()}
            </p>
        </div>
    )
}

const Apps = () => {

    const name = 'peter'
    const age = 10

    return (
        <div>
            <h1>
                Greetings
            </h1>
            <Hello name='maya' age={29 + 10} />
            <Hello name={name} age={age} />
        </div>

    )

}

export default Apps; 