"use client"

import type React from "react"

import { useState } from "react"
import { Send } from "lucide-react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <div>
            <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">Contact</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Rejoignez Notre Cercle</h2>
            <div className="w-16 h-px bg-primary mb-8" />
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Vous souhaitez devenir membre de The Heritage Club ? Remplissez le formulaire ci-contre et notre équipe
              vous contactera pour discuter de votre candidature.
            </p>

            <div className="space-y-6">
              <div>
                <p className="text-foreground font-medium mb-1">Adresse</p>
                <p className="text-muted-foreground">42 Avenue des Champs-Élysées, 75008 Paris</p>
              </div>
              <div>
                <p className="text-foreground font-medium mb-1">Téléphone</p>
                <p className="text-muted-foreground">+33 1 42 68 53 00</p>
              </div>
              <div>
                <p className="text-foreground font-medium mb-1">Email</p>
                <p className="text-muted-foreground">contact@theheritageclub.com</p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-card p-8 lg:p-12 border border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm text-foreground mb-2 tracking-wider uppercase">
                  Nom Complet
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm text-foreground mb-2 tracking-wider uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm text-foreground mb-2 tracking-wider uppercase">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="interest" className="block text-sm text-foreground mb-2 tracking-wider uppercase">
                  Centre d&apos;intérêt
                </label>
                <select
                  id="interest"
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full px-4 py-3 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
                  required
                >
                  <option value="">Sélectionnez une option</option>
                  <option value="automobiles">Automobiles de Collection</option>
                  <option value="horses">Monde Équestre</option>
                  <option value="both">Les Deux</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-foreground mb-2 tracking-wider uppercase">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Parlez-nous de votre passion..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-primary text-primary-foreground tracking-widest uppercase text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-3"
              >
                Envoyer
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
