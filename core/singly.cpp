#include <iostream>
#include <vector>
#include <string>
#include <sstream>
#include <fstream>
#include <algorithm>

// Simple JSON helper
std::string to_json(const std::vector<int>& list, const std::string& status, const std::string& msg = "") {
    std::stringstream ss;
    ss << "{";
    ss << "\"status\": \"" << status << "\",";
    ss << "\"message\": \"" << msg << "\",";
    ss << "\"list\": [";
    for (size_t i = 0; i < list.size(); ++i) {
        ss << list[i];
        if (i < list.size() - 1) ss << ",";
    }
    ss << "]";
    ss << "}";
    return ss.str();
}

std::vector<int> load_state(const std::string& filepath) {
    std::vector<int> list;
    std::ifstream file(filepath);
    if (file.is_open()) {
        std::string content((std::istreambuf_iterator<char>(file)), std::istreambuf_iterator<char>());
        // Very basic JSON parsing: assume "list": [1, 2, 3] format or just raw numbers for now to simplify
        // Actually, let's just store the list as space-separated values in a separate text file for simplicity of C++ parsing, 
        // OR parse the JSON. 
        // Given constraints, let's try to find the "list" array in the JSON.
        size_t start = content.find("\"list\": [");
        if (start != std::string::npos) {
            start += 9;
            size_t end = content.find("]", start);
            std::string list_str = content.substr(start, end - start);
            std::stringstream ss(list_str);
            std::string segment;
            while (std::getline(ss, segment, ',')) {
                try {
                    list.push_back(std::stoi(segment));
                } catch (...) {}
            }
        }
    }
    return list;
}

void save_state(const std::string& filepath, const std::vector<int>& list) {
    std::ofstream file(filepath);
    if (file.is_open()) {
        file << to_json(list, "success", "State saved");
    }
}

int main(int argc, char* argv[]) {
    if (argc < 3) {
        std::cout << "{\"status\": \"error\", \"message\": \"Invalid arguments\"}" << std::endl;
        return 1;
    }

    std::string operation = argv[1];
    std::string state_file = "backend/states/sll_state.json"; // Default, can be overridden
    // Check if state file path is passed
    for(int i=0; i<argc; ++i) {
        if(std::string(argv[i]) == "--state" && i+1 < argc) {
            state_file = argv[i+1];
        }
    }

    std::vector<int> list = load_state(state_file);
    std::string message = "Operation successful";
    std::string status = "success";

    try {
        if (operation == "insert") {
            // args: insert <value> [position/type]
            // types: begin, end, pos <index>
            // Simplification: ./singly insert <value> <type> <index>
            // Example: ./singly insert 10 begin
            // Example: ./singly insert 10 end
            // Example: ./singly insert 10 pos 2
            
            if (argc < 4) throw std::runtime_error("Missing value or type for insert");
            int value = std::stoi(argv[2]);
            std::string type = argv[3];

            if (type == "begin") {
                list.insert(list.begin(), value);
            } else if (type == "end") {
                list.push_back(value);
            } else if (type == "pos") {
                if (argc < 5) throw std::runtime_error("Missing index for insert pos");
                int index = std::stoi(argv[4]);
                if (index < 0 || index > list.size()) throw std::runtime_error("Index out of bounds");
                list.insert(list.begin() + index, value);
            } else {
                throw std::runtime_error("Invalid insert type");
            }
        } else if (operation == "delete") {
            // ./singly delete <type> [value/index]
            if (argc < 3) throw std::runtime_error("Missing type for delete");
            std::string type = argv[2];

            if (type == "begin") {
                if (!list.empty()) list.erase(list.begin());
            } else if (type == "end") {
                if (!list.empty()) list.pop_back();
            } else if (type == "pos") {
                if (argc < 4) throw std::runtime_error("Missing index for delete pos");
                int index = std::stoi(argv[3]);
                if (index < 0 || index >= list.size()) throw std::runtime_error("Index out of bounds");
                list.erase(list.begin() + index);
            } else if (type == "value") {
                if (argc < 4) throw std::runtime_error("Missing value for delete value");
                int value = std::stoi(argv[3]);
                auto it = std::find(list.begin(), list.end(), value);
                if (it != list.end()) list.erase(it);
                else throw std::runtime_error("Value not found");
            } else {
                throw std::runtime_error("Invalid delete type");
            }
        } else if (operation == "search") {
            if (argc < 3) throw std::runtime_error("Missing value for search");
            int value = std::stoi(argv[2]);
            auto it = std::find(list.begin(), list.end(), value);
            if (it != list.end()) {
                message = "Value found at index " + std::to_string(std::distance(list.begin(), it));
            } else {
                status = "error";
                message = "Value not found";
            }
        } else if (operation == "traverse") {
            // Just return list
        } else if (operation == "update") {
             if (argc < 4) throw std::runtime_error("Missing index or value for update");
             int index = std::stoi(argv[2]);
             int value = std::stoi(argv[3]);
             if (index < 0 || index >= list.size()) throw std::runtime_error("Index out of bounds");
             list[index] = value;
        } else if (operation == "reset") {
            list.clear();
            message = "List reset successfully";
        } else {
            throw std::runtime_error("Unknown operation");
        }
    } catch (const std::exception& e) {
        status = "error";
        message = e.what();
    }

    save_state(state_file, list);
    std::cout << to_json(list, status, message) << std::endl;

    return 0;
}
