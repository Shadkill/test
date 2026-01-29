import { describe, test, expect } from 'vitest'; 
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom'; 
import ParamEditor from './ParamEditor';


const mockParams: any = [
  { id: 1, name: 'Назначение', type: 'string' },
  { id: 2, name: 'Длина', type: 'string' },
];

const mockModel: any = {
  paramsValues: [
    { paramId: 1, value: 'повседневное' },
    { paramId: 2, value: 'макси' },
  ],
  colors: [],
};

describe('ParamEditor Component', () => {
  
  test('отображает все названия параметров из params', () => {
    render(<ParamEditor params={mockParams} model={mockModel} />);
    
    expect(screen.getByText('Назначение')).toBeInTheDocument();
    expect(screen.getByText('Длина')).toBeInTheDocument();
  });

  test('корректно инициализирует input-ы значениями из model', () => {
    render(<ParamEditor params={mockParams} model={mockModel} />);
    
    const input1 = screen.getByLabelText('Назначение') as HTMLInputElement;
    const input2 = screen.getByLabelText('Длина') as HTMLInputElement;

    expect(input1.value).toBe('повседневное');
    expect(input2.value).toBe('макси');
  });

  test('getModel() возвращает обновленную структуру после изменения инпута', () => {
   
    const ref = React.createRef<ParamEditor>();
    render(<ParamEditor ref={ref} params={mockParams} model={mockModel} />);

    const input = screen.getByLabelText('Назначение');
    

    fireEvent.change(input, { target: { value: 'спортивное' } });

    const updatedModel = ref.current?.getModel();


    expect(updatedModel?.paramsValues).toContainEqual({
      paramId: 1,
      value: 'спортивное'
    });
    
    
    expect(updatedModel?.paramsValues).toContainEqual({
      paramId: 2,
      value: 'макси'
    });
  });
});