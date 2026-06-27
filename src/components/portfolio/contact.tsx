import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send, Github, Linkedin, Mail, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(_values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      form.reset();
      toast({
        title: "Message sent successfully!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
    }, 1500);
  }

  return (
    <section className="w-full py-24 md:py-32 relative" id="contact">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-4 mb-16 items-center text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            <span className="text-primary font-mono text-xl md:text-3xl block mb-2">07. What's Next?</span>
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mt-2" />
          <p className="text-muted-foreground mt-4 max-w-md">
            I'm always open to connecting — whether it's about opportunities, collaborations, or just a good conversation. Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_2fr] gap-12 mt-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center border border-secondary/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-mono">Location</div>
                  <span className="text-foreground font-medium">Cherthala, Kerala</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-mono">Email</div>
                  <a href="mailto:adeenanizar707@gmail.com" className="text-foreground hover:text-primary transition-colors font-medium break-all">
                    adeenanizar707@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-border">
              <div className="text-sm text-muted-foreground font-mono mb-4">Find me on</div>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.linkedin.com/in/adeena-nizar-133a65337"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-card border border-border hover:border-secondary hover:text-secondary text-muted-foreground transition-colors group"
                  data-testid="link-linkedin"
                >
                  <Linkedin className="w-5 h-5 shrink-0 group-hover:text-secondary transition-colors" />
                  <span className="text-sm font-medium truncate">linkedin.com/in/adeena-nizar-133a65337</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-card border border-border hover:border-primary hover:text-primary text-muted-foreground transition-colors group"
                  data-testid="link-github"
                >
                  <Github className="w-5 h-5 shrink-0 group-hover:text-primary transition-colors" />
                  <span className="text-sm font-medium">GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card p-8 rounded-2xl border border-border shadow-lg"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" className="bg-background/50 focus-visible:ring-primary h-12" data-testid="input-name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="your@email.com" type="email" className="bg-background/50 focus-visible:ring-primary h-12" data-testid="input-email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="What's on your mind?"
                          className="min-h-[150px] bg-background/50 focus-visible:ring-primary resize-none"
                          data-testid="textarea-message"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" size="lg" className="w-full gap-2 h-14 font-bold text-base bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity" disabled={isSubmitting} data-testid="button-submit">
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
