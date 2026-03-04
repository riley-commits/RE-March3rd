import { useState } from "react";
import { DashboardLayout } from "../../components/DashboardLayout";
import { mockMessages, mockConversation } from "../../../data/mockData";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Search, Send, Paperclip } from "lucide-react";
import { Badge } from "../../components/ui/badge";

export default function InvestorMessages() {
  const [selectedConversation, setSelectedConversation] = useState("c1");
  const [newMessage, setNewMessage] = useState("");

  return (
    <DashboardLayout role="investor">
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Messages</h1>
            <p className="text-slate-600">Communicate with operators and support</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 h-[calc(100vh-240px)]">
          {/* Conversations List */}
          <Card className="p-4 overflow-y-auto">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <Input placeholder="Search conversations..." className="pl-9 h-10" />
              </div>
            </div>

            <div className="space-y-2">
              {mockMessages.map((message) => (
                <div
                  key={message.id}
                  className={`p-4 rounded-lg cursor-pointer transition-colors ${
                    selectedConversation === message.conversationId
                      ? "bg-blue-50 border-2 border-blue-200"
                      : "bg-white hover:bg-slate-50 border-2 border-transparent"
                  }`}
                  onClick={() => setSelectedConversation(message.conversationId)}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-semibold text-white">{message.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-slate-900 text-sm truncate">{message.participantName}</h4>
                        {message.unread && (
                          <Badge className="bg-blue-600 text-white px-2 py-0 text-xs">New</Badge>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 mb-1">{message.participantRole}</p>
                      <p className="text-xs text-slate-500 line-clamp-2">{message.lastMessage}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Chat Window */}
          <Card className="col-span-2 flex flex-col">
            {/* Chat Header */}
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="font-semibold text-white">DW</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">David Williams</h3>
                  <p className="text-sm text-slate-600">Skyline Capital Partners</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {mockConversation.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isCurrentUser ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[70%] ${msg.isCurrentUser ? "order-2" : "order-1"}`}>
                    <div
                      className={`rounded-2xl px-4 py-3 ${
                        msg.isCurrentUser
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-900"
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 px-2">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-6 border-t border-slate-200">
              <div className="flex items-end gap-3">
                <Button variant="outline" size="icon" className="flex-shrink-0">
                  <Paperclip className="w-5 h-5" />
                </Button>
                <div className="flex-1">
                  <Input
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && newMessage.trim()) {
                        setNewMessage("");
                      }
                    }}
                    className="resize-none"
                  />
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 flex-shrink-0">
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
