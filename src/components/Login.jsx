import { ErrorMessage, Field, Form, Formik } from "formik"
import { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import * as Yup from "yup";



const Login =()=>{

    const [captcha,setCaptcha] = useState(null)

      const initialValues = {
    email: "",
    password: ""
  };

    const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid Email")
      .required("Email is required"),

    password: Yup.string()
      .required("Password is required")
  });



const submitHandler=(values)=>{
    if(!captcha){
        alert('plesae verify Recaptcha')
        return
    }
    console.log(values)
}



    return(
        <>
        <h2>Login page</h2>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={submitHandler}>
            <Form>
                <div>
                    <Field
                    type = 'email'
                    name = 'email'
                    placeholder = "Email"
                    />
                    <ErrorMessage
                        name="email"
                        component='p'
                    />
                </div>

                <div>
                    <Field
                    type = 'password'
                    name = 'password'
                    placeholder = "Password"
                    />
                      <ErrorMessage
                        name="password"
                        component='p'   
                        className="error"
                    />
                </div>

                <div>
                    <ReCAPTCHA sitekey="6Lektw4tAAAAABC4RzlaBouSnIjBmnXdcEZRHf9W" onChange={(token)=>setCaptcha(token)} />
                </div>


                <button type="submit">
                    Login
                </button>
            </Form>
        </Formik>
        </>
    )
}
export default Login