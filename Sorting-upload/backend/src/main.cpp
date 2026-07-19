#include <iostream>
#include <string>
#include <vector>

#include "httplib.h"
#include "json.hpp"
#include "sorter.h"

using json = nlohmann::json;

namespace {

void addCors(httplib::Response& res) {
    res.set_header("Access-Control-Allow-Origin", "*");
    res.set_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.set_header("Access-Control-Allow-Headers", "Content-Type");
}

json stepToJson(const sv::Step& s) {
    switch (s.type) {
        case sv::StepType::Compare:
            return json{{"type", "compare"}, {"a", s.a}, {"b", s.b}};
        case sv::StepType::Swap:
            return json{{"type", "swap"}, {"a", s.a}, {"b", s.b}};
        case sv::StepType::Overwrite:
            return json{
                {"type", "overwrite"}, {"index", s.index}, {"value", s.value}};
        case sv::StepType::Sorted:
            return json{{"type", "sorted"}, {"index", s.index}};
    }
    return json{};
}

}  // namespace

int main() {
    httplib::Server svr;

    // CORS preflight for any route.
    svr.Options(R"(/.*)", [](const httplib::Request&, httplib::Response& res) {
        addCors(res);
        res.status = 204;
    });

    svr.Get("/", [](const httplib::Request&, httplib::Response& res) {
        addCors(res);
        res.set_content("Sort Visualizer C++ backend is running.", "text/plain");
    });

    svr.Get("/api/algorithms",
            [](const httplib::Request&, httplib::Response& res) {
                addCors(res);
                json arr = json::array();
                for (const auto& a : sv::algorithmCatalog()) {
                    arr.push_back({
                        {"id", a.id},
                        {"name", a.name},
                        {"category", a.category},
                        {"implemented", a.implemented},
                        {"complexity",
                         {{"best", a.best},
                          {"average", a.average},
                          {"worst", a.worst},
                          {"space", a.space}}},
                        {"description", a.description},
                    });
                }
                res.set_content(arr.dump(), "application/json");
            });

    svr.Post("/api/sort", [](const httplib::Request& req,
                             httplib::Response& res) {
        addCors(res);
        try {
            json body = json::parse(req.body);
            std::string algorithm = body.at("algorithm").get<std::string>();
            std::vector<int> array =
                body.at("array").get<std::vector<int>>();

            sv::Recorder rec(array);
            bool implemented = sv::runAlgorithm(algorithm, rec);

            json steps = json::array();
            if (implemented) {
                for (const auto& s : rec.steps) steps.push_back(stepToJson(s));
            }

            json out = {{"algorithm", algorithm},
                        {"implemented", implemented},
                        {"steps", steps}};
            res.set_content(out.dump(), "application/json");
        } catch (const std::exception& e) {
            res.status = 400;
            res.set_content(json{{"error", e.what()}}.dump(),
                            "application/json");
        }
    });

    const char* host = "127.0.0.1";
    const int port = 8080;
    std::cout << "Sort Visualizer backend listening on http://" << host << ":"
              << port << std::endl;

    if (!svr.listen(host, port)) {
        std::cerr << "Failed to bind to " << host << ":" << port << std::endl;
        return 1;
    }
    return 0;
}
