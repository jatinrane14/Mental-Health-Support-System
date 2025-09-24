import React from 'react'

const Footer = () => {
  return (
    <React.Fragment>
        <footer class="bg-white border-t border-gray-100 mt-auto">
                <div class="max-w-6xl mx-auto px-4 py-12">
                    <div class="text-center mb-8">
                        <div class="inline-flex items-center justify-center w-12 h-12 bg-mindwell-purple rounded-xl mb-4">
                            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800 mb-3">MindWell</h3>
                        <p class="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            Supporting student mental health with privacy, empathy, and evidence-based resources.
                        </p>
                    </div>

                    <div class="bg-gray-50 rounded-lg p-6 text-center max-w-3xl mx-auto mb-8">
                        <p class="text-gray-600 mb-2">
                            This platform is designed to complement, not replace, professional mental health services.
                        </p>
                        <p class="text-gray-700 font-medium">
                            If you're in crisis, please contact emergency services or a mental health crisis line immediately.
                        </p>
                    </div>

                    <div class="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h4 class="font-semibold text-gray-800 mb-4">Resources</h4>
                            <ul class="space-y-2 text-sm text-gray-600">
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Self-Care Tools</a></li>
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Meditation Guides</a></li>
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Stress Management</a></li>
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Sleep Support</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 class="font-semibold text-gray-800 mb-4">Support</h4>
                            <ul class="space-y-2 text-sm text-gray-600">
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Help Center</a></li>
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Contact Us</a></li>
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Community Guidelines</a></li>
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Feedback</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 class="font-semibold text-gray-800 mb-4">Crisis Resources</h4>
                            <ul class="space-y-2 text-sm text-gray-600">
                                <li><span class="font-medium">Suicide Prevention:</span> 988</li>
                                <li><span class="font-medium">Crisis Text:</span> 741741</li>
                                <li><span class="font-medium">Emergency:</span> 911</li>
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">More Resources</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 class="font-semibold text-gray-800 mb-4">About</h4>
                            <ul class="space-y-2 text-sm text-gray-600">
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Our Mission</a></li>
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Privacy Policy</a></li>
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Terms of Service</a></li>
                                <li><a href="#" class="hover:text-mindwell-purple transition-colors">Accessibility</a></li>
                            </ul>
                        </div>
                    </div>

                    <div class="border-t border-gray-100 pt-6 flex flex-col md:flex-row justify-between items-center">
                        <p class="text-sm text-gray-500 mb-4 md:mb-0">
                            © 2025 MindWell. All rights reserved. Made with care for student wellbeing.
                        </p>
                        <div class="flex space-x-4">
                            <a href="#" class="text-gray-400 hover:text-mindwell-purple transition-colors">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                </svg>
                            </a>
                            <a href="#" class="text-gray-400 hover:text-mindwell-purple transition-colors">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                                </svg>
                            </a>
                            <a href="#" class="text-gray-400 hover:text-mindwell-purple transition-colors">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.199.083.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
    </React.Fragment>
  )
}

export default Footer
