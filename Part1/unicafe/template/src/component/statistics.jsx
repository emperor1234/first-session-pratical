import React from 'react'

export default function Statistics(props) {
    
  return (
   
    <div>
       <table>
        <thead>
        <tr>
            <th>
                Grade
            </th>
            <th>
                Score
            </th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td>
                Good 
            </td>
             
            <td>
                {props.good}
            </td>
        </tr>
        <tr>
            <td>
                Neutral
            </td>
            <td>
                {props.neutral}
            </td>
        </tr>
        <tr>
            <td>
                Bad
            </td>
            <td>
                {props.bad}
            </td>
        </tr>
        <tr>
            <td>
                All
            </td>
            <td>
                {props.all}
            </td>
        </tr>
        <tr>
            <td>
                Average
            </td>
            <td>
                {props.average}
            </td>
        </tr>
        <tr>
            <td>
                Positive
            </td>
            <td>
                {props.positive}
            </td>
        </tr>
        </tbody>
       </table>
    </div>
  )
}