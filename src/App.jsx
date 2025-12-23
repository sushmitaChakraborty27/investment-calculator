import CustomFormInput from "./components/CustomFormInput";
import {calculateInvestmentResults, formatter} from "./util/investment";
import {useState} from "react";

const INITIAL_INVESTMENT_PARAMETERS = {
  initialInvestment : 0,
  annualInvestment : 0,
  expectedReturn : 0,
  duration : 0,
}

function App() {
  const [investmentParameters, setInvestmentParameters] = useState(INITIAL_INVESTMENT_PARAMETERS);

  //from saved data
  let calculatedResult = calculateInvestmentResults(investmentParameters);
  console.log("calculatedResult 1");
  console.log(calculatedResult);

  const initialInvestmentAmount = calculatedResult.length > 0 ? (calculatedResult[0].valueEndOfYear - calculatedResult[0].interest - calculatedResult[0].annualInvestment ): 0;

  const onUserInput = (e, parameterName) => {
    e.preventDefault();
    console.log("Entered Initial Amount : ");
    console.log(e.target.value);
    let providedValue = parseInt(e.target.value);

    setInvestmentParameters(prevVal => {
      let newObj = {...prevVal, [parameterName] : providedValue}
      return newObj;
    })
  }

  return (
    <>
      <div id="user-input">
        <CustomFormInput label="INITIAL INVESTMENT" id="ini_amt" onType={onUserInput} parameterName="initialInvestment"/>
        <br />
        <CustomFormInput label="ANNUAL INVESTMENT" id="ann_amt" onType={onUserInput} parameterName="annualInvestment" />
        <br />
        <CustomFormInput label="EXPECTED RETURN" id="exp_ret" onType={onUserInput} parameterName="expectedReturn"  />
        <br />
        <CustomFormInput label="DURATION" id="dur" onType={onUserInput} parameterName="duration" />
      </div>

      { calculatedResult.length > 0 &&
        (<table id="result">
          <thead>
            <tr>
              <th>Year</th>
              <th>Invested value</th>
              <th>Interest (Year)</th>
              <th>Total Interest</th>
              <th>Invested Capital</th>
            </tr>
          </thead>
          <tbody>
            {calculatedResult.map((paramsOb) => {
              const totalInterest = paramsOb.valueEndOfYear - (paramsOb.annualInvestment * paramsOb.year) - initialInvestmentAmount;
              return (
                <tr key={paramsOb.year}>
                <td>{paramsOb.year}</td>
                <td>{formatter.format(paramsOb.valueEndOfYear)}</td>
                <td>{formatter.format(paramsOb.interest)}</td>
                <td>{formatter.format(totalInterest)}</td>
                <td>{formatter.format(paramsOb.valueEndOfYear - paramsOb.interest)}</td>
              </tr>
              )
            }
            
          )}
          </tbody>
        </table>)
      }
        
    </>
  )
}

export default App
