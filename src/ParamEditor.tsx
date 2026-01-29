import React from "react"

interface Param{
  id:number;
  name:string;
  type:'string';
}
interface ParamValue{
  paramId:number;
  value:string;

}

interface Color{
  id:number;
  name:string
}
interface Model{
  paramsValues: ParamValue[];
  colors: Color[]
}
interface Props{
  params:Param[];
  model: Model;
}
interface State{
  values: Record<number,string>
}

class ParamEditor extends React.Component<Props, State>{
  constructor(props:Props){
    super(props);
    const initialValues: Record<number,string> ={};
    props.params.forEach((param)=>{
      const existingValue = props.model.paramsValues.find(pv => pv.paramId===param.id);
      initialValues[param.id] = existingValue ? existingValue.value:'';
    });
    this.state = {
      values:initialValues,
    };
  }

  handleInputChange = (paramId:number, value:string)=>{
    this.setState((prevState)=>({
      values:{
        ...prevState.values,
        [paramId]:value,
      },
    }));
  }

  public getModel():Model{
    const paramsValues:ParamValue[] = Object.keys(this.state.values).map((id)=>({
      paramId:Number(id),
      value:this.state.values[Number(id)],
    }));
    return{
      paramsValues,
      colors:this.props.model.colors,
    };
  }
  render(){
    const {params} = this.props;
    const {values} = this.state;
    return(
      <div style={{padding:'20px', fontFamily:'sans-serif'}}>
        <h2>Редактор параметров</h2>
        {params.map((param)=>(
          <div key={param.id} style={{marginBottom:'15px', display:'flex', alignItems:'center'}}>
            <label htmlFor={`param-${param.id}`} style={{width:'150px',fontWeight:'bold'}}>
              {param.name}
            </label>
            <input id={`param-${param.id}`} type="text" value={values[param.id]||''}  onChange={(e)=>this.handleInputChange(param.id,e.target.value)}
            style={{
              padding:'5px',
              borderRadius:'4px',
              border:'1px solid #ccc',
              flexGrow:1
            }}/>
            
          </div>
        ))}
        <button onClick={()=>console.log('Current Model:', this.getModel())}
          style={{marginTop:'20px', padding:'10px 20px',cursor:'pointer'}}> Печать модели в консоль</button>
      </div>
    )
  }
}

export default ParamEditor;

