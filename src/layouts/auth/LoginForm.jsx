import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext"
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { InputText } from "primereact/inputtext"
import { Password } from 'primereact/password'
import { Card } from "primereact/card"
import { Button } from "primereact/button"
import { useNavigate } from "react-router-dom"

const LoginForm = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const initialValuesUser = { email: '', password: '' }

  const validationSchemaUser = Yup.object({
    email: Yup.string().email('Email inválido').required('Campo requerido'),
    password: Yup.string().required('Campo requerido')
  });

  const onSubmitLogin = async (values) => {
    await login(values);
    navigate('/'); // redirige al home después del login
  };

  return (
    <Card title='Iniciar sesión'>
      <Formik initialValues={initialValuesUser} validationSchema={validationSchemaUser} onSubmit={onSubmitLogin}>
        {({ handleChange, values }) => (
          <Form>
            <label>Email</label>
            <InputText name='email' value={values.email} onChange={handleChange} />
            <span className="text-danger"> <ErrorMessage name='email' /> </span>

            <label>Contraseña</label>
            <Password name='password' value={values.password} onChange={handleChange} feedback={false} />
            <span className="text-danger"> <ErrorMessage name='password' /> </span>

            <Button label='Iniciar sesión' type='submit' className="mt-2" />
          </Form>
        )}
      </Formik>
    </Card>
  );
};

export default LoginForm;
