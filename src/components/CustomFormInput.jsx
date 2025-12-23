export default function CustomFormInput({label, inputId, onType, parameterName}){
    return (
        <div id="input-group">
          <label>{label}</label>
          <input type="number" id={inputId} onChange={(event) => onType(event,parameterName)}/>
        </div>
    )
}