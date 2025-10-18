"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { authService } from "@/api/services/authService";
import { useDispatch } from "react-redux";
import { setToken } from "@/store/features/auth/authSlice";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  email: z.string().email(),
});
export default function Login() {
    const disPatch = useDispatch()
    const route = useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

 async function onSubmit(values: z.infer<typeof formSchema>) {
    const res = await authService.login({email: values.email})
    disPatch(setToken(res.token))
    if(res.token) {
        route.push('/')
    }
  }
  
   return (
    <div className="max-w-3xl mx-auto h-screen space-y-8 flex justify-center items-center">
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="xyz.gmail.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
    </div>
  )
}
