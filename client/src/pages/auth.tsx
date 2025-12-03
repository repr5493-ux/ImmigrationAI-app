import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

const formSchema = z.object({
  email: z.string().email(),
});

export default function AuthPage() {
  const { login } = useAuth();
  const { t } = useI18n();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (values: z.infer<typeof formSchema>, role: "staff" | "applicant") => {
    login(values.email, role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="mb-8 text-center">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-lg shadow-primary/30">
            IA
          </div>
          <h1 className="text-2xl font-bold">{t("auth.loginTitle")}</h1>
          <p className="text-muted-foreground">{t("auth.loginSub")}</p>
        </div>

        <Card className="border-none shadow-xl">
          <CardContent className="pt-6">
            <Tabs defaultValue="applicant">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="applicant">Applicant</TabsTrigger>
                <TabsTrigger value="staff">Partner</TabsTrigger>
              </TabsList>

              <TabsContent value="applicant">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit((v) => onSubmit(v, 'applicant'))} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("auth.emailLabel")}</FormLabel>
                          <FormControl>
                            <Input placeholder="name@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full h-11 text-base" disabled={form.formState.isSubmitting}>
                      {t("auth.clientLogin")}
                    </Button>
                  </form>
                </Form>
              </TabsContent>

              <TabsContent value="staff">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit((v) => onSubmit(v, 'staff'))} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("auth.emailLabel")}</FormLabel>
                          <FormControl>
                            <Input placeholder="partner@lawfirm.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full h-11 text-base" variant="secondary" disabled={form.formState.isSubmitting}>
                      {t("auth.staffLogin")}
                    </Button>
                  </form>
                </Form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}